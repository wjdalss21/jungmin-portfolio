import { useState, type FormEvent } from 'react'
import { CheckCircle, PaperPlaneTilt, WarningCircle } from '@phosphor-icons/react'
import { useLang } from '@/i18n/useLang'

// Web3Forms 공개용 Access Key (클라이언트 노출을 전제로 발급되며, 등록 도메인에서만 동작)
const WEB3FORMS_ACCESS_KEY = 'ead6b7f7-bcb0-4b99-ac03-b887c4c93c2f'
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

type Status = 'idle' | 'sending' | 'success' | 'error'

const FIELD =
  'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/45 outline-none transition focus:border-white/60 focus:bg-white/15'

// 방문자가 사이트에서 바로 메일을 보낼 수 있는 문의 폼
export default function ContactForm() {
  const { t } = useLang()
  const f = t.contactForm
  const [status, setStatus] = useState<Status>('idle')
  // 실패 시 Web3Forms가 돌려준 원인 메시지 (문제 파악용)
  const [detail, setDetail] = useState('')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_ACCESS_KEY)
    formData.append('subject', '[포트폴리오] 새 문의가 도착했습니다')
    formData.append('from_name', 'Jungmin Portfolio')

    setStatus('sending')
    setDetail('')
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: formData })
      const data = await response.json().catch(() => ({}))
      if (response.ok && data.success) {
        setStatus('success')
        form.reset()
      } else {
        console.error('Web3Forms error', response.status, data)
        setDetail(data.message ?? `HTTP ${response.status}`)
        setStatus('error')
      }
    } catch (err) {
      console.error('Web3Forms request failed', err)
      setDetail(err instanceof Error ? err.message : String(err))
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 print:hidden" aria-label={f.title}>
      <h3 className="text-lg font-bold">{f.title}</h3>
      {/* 스팸 봇 차단용 숨김 필드 */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-white/80">
          {f.name}
          <input type="text" name="name" required maxLength={60} autoComplete="name" className={FIELD} />
        </label>
        <label className="grid gap-1.5 text-sm text-white/80">
          {f.email}
          <input type="email" name="email" required autoComplete="email" className={FIELD} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm text-white/80">
        {f.message}
        <textarea
          name="message"
          required
          rows={5}
          maxLength={3000}
          placeholder={f.messagePlaceholder}
          className={`${FIELD} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn bg-white text-deep hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
          {status === 'sending' ? f.sending : f.submit}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === 'success' && (
            <span className="inline-flex items-center gap-1.5 text-[#CFE3FF]">
              <CheckCircle size={18} weight="fill" aria-hidden="true" />
              {f.success}
            </span>
          )}
          {status === 'error' && (
            <span className="inline-flex items-center gap-1.5 text-[#FFD2D2]">
              <WarningCircle size={18} weight="fill" aria-hidden="true" />
              {f.error}
            </span>
          )}
          {status === 'error' && detail && (
            <span className="mt-1 block text-xs text-white/70">({detail})</span>
          )}
        </p>
      </div>
    </form>
  )
}
