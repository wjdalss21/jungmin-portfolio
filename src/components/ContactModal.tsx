import { useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from '@phosphor-icons/react'
import ContactForm from '@/pages/Home/ContactForm'
import { useLang } from '@/i18n/useLang'

// 메일 주소를 누르면 뜨는 메시지 보내기 팝업. 트리거 버튼의 모양은 호출하는 쪽에서 정함
export default function ContactModal({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const { t } = useLang()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        // 바깥(배경)을 누르면 닫힘
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false)
        }}
        aria-label={t.contactForm.title}
        className="m-auto w-[min(40rem,calc(100%-2rem))] rounded-card bg-deep p-0 text-white shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-6 md:p-10">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.contactForm.close}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
          {open && <ContactForm />}
        </div>
      </dialog>
    </>
  )
}
