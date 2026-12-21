import { useState } from 'react'
import { Check, Copy, DownloadSimple, EnvelopeSimple, GithubLogo } from '@phosphor-icons/react'
import Reveal from '../../components/Reveal'
import ContactModal from '../../components/ContactModal'
import ScrollHighlightText from '../../components/ScrollHighlightText'
import { useLang } from '../../i18n/useLang'
import { SUMMARY_PDF_FILENAME, SUMMARY_PDF_URL } from '../../data/content'

export default function ContactSection() {
  const { profile, t } = useLang()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // 복사 권한이 없으면 메일 앱으로 대신 연결
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <Reveal className="rounded-card bg-deep px-6 py-16 text-white md:px-16 md:py-24">
          {/* 소개 제목과 같은 효과: 스크롤에 맞춰 단어가 순서대로 진해짐 */}
          <ScrollHighlightText
            lines={[profile.contactTitle]}
            className="max-w-[24ch] text-2xl font-bold leading-[1.3] tracking-tight md:text-4xl"
          />
          <p className="mt-6 max-w-[48ch] text-lg text-white/80">{profile.contactBody}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {/* 메일 주소를 누르면 메시지 보내기 팝업이 뜸 */}
            <ContactModal className="btn bg-white text-deep hover:-translate-y-0.5">
              <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
              {profile.email}
            </ContactModal>
            <button
              type="button"
              onClick={copyEmail}
              className="btn border border-white/40 text-white hover:border-white/70 print:hidden"
            >
              {copied ? <Check size={18} weight="bold" aria-hidden="true" /> : <Copy size={18} weight="bold" aria-hidden="true" />}
              {copied ? t.contactForm.copied : t.contactForm.copy}
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn border border-white/40 text-white hover:border-white/70"
            >
              <GithubLogo size={18} weight="bold" aria-hidden="true" />
              {profile.githubLabel}
            </a>
            <a
              href={SUMMARY_PDF_URL}
              download={SUMMARY_PDF_FILENAME}
              aria-label={t.pdfDownloadAria}
              className="btn border border-white/40 text-white hover:border-white/70 print:hidden"
            >
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              {t.pdfDownload}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
