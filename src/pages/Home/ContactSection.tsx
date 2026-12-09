import { useState } from 'react'
import { Check, Copy, EnvelopeSimple, GithubLogo } from '@phosphor-icons/react'
import Reveal from '../../components/Reveal'
import { useLang } from '../../i18n/useLang'
import ContactForm from './ContactForm'

export default function ContactSection() {
  const { profile, t } = useLang()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // 복사 권한이 없으면 메일 링크로 대신 연결
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <Reveal className="grid gap-12 rounded-card bg-deep px-6 py-16 text-white md:px-16 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="max-w-[24ch] text-2xl font-bold leading-[1.3] tracking-tight md:text-4xl">
              {profile.contactTitle}
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg text-white/80">{profile.contactBody}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn bg-white text-deep hover:-translate-y-0.5">
                <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                {profile.email}
              </a>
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
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
