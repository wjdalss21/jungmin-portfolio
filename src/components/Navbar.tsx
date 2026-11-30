import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { List, X } from '@phosphor-icons/react'
import { useLang } from '../i18n/useLang'
import LanguageToggle from './LanguageToggle'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const { t, profile } = useLang()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const navItems = [
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.competencies, href: '/#competencies' },
    { label: t.nav.projects, href: '/#projects' },
    { label: t.nav.research, href: '/#research' },
    { label: t.nav.skills, href: '/#skills' },
  ]
  const { pathname } = useLocation()
  const active = useActiveSection(
    navItems.map((item) => item.href.slice(2)),
    pathname === '/',
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line/10 bg-bg/85 backdrop-blur-md print:hidden">
      <nav className="container-page flex h-16 items-center justify-between" aria-label={t.nav.aria}>
        <Link to="/" className="text-base font-bold tracking-tight text-ink" onClick={close}>
          {profile.name}
          <span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                aria-current={active === item.href.slice(2) ? 'location' : undefined}
                className={`relative py-1 text-sm transition-colors hover:text-ink after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${
                  active === item.href.slice(2)
                    ? 'font-semibold text-ink after:scale-x-100'
                    : 'font-medium text-ink-soft after:scale-x-0'
                }`}
              >
                {/* 굵은 글자 폭을 투명하게 미리 확보해 굵기가 바뀌어도 옆 메뉴가 밀리지 않게 함 */}
                <span className="grid">
                  <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-semibold">
                    {item.label}
                  </span>
                  <span className="col-start-1 row-start-1 text-center">{item.label}</span>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <LanguageToggle />
          </li>
          <li>
            <Link to="/#contact" className="btn-primary !py-2">
              {t.contact}
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            className="-mr-3 p-3 text-ink"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-page flex flex-col gap-1 pb-6 md:hidden">
          {[...navItems, { label: t.contact, href: '/#contact' }].map((item) => (
            <li key={item.href}>
              <Link to={item.href} onClick={close} className="block py-3 text-lg font-semibold text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
