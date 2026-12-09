import { useLang } from '../i18n/useLang'
import ContactModal from './ContactModal'

export default function Footer() {
  const { profile } = useLang()

  return (
    <footer className="border-t border-line/10">
      <div className="container-page flex flex-col gap-2 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 {profile.name}</p>
        <ContactModal className="self-start text-left hover:text-accent-ink hover:underline md:self-auto">
          {profile.email}
        </ContactModal>
      </div>
    </footer>
  )
}
