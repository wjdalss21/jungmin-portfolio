import { Link } from 'react-router-dom'
import { ArrowUpRight, ChartBar, Code, Lightbulb } from '@phosphor-icons/react'
import Reveal from '@/components/Reveal'
import { useLang } from '@/i18n/useLang'

// 데이터 분석, AI 서비스 기획, 구현 순서
const ICONS = [ChartBar, Lightbulb, Code]

export default function CompetenciesSection() {
  const { profile } = useLang()
  const c = profile.competencies

  return (
    <section id="competencies" className="section bg-surface">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">{c.title}</h2>
          <p className="mt-4 max-w-[60ch] text-lg">{c.intro}</p>
        </Reveal>

        <ol className="mt-14 grid gap-5 lg:grid-cols-3">
          {c.items.map((item, i) => {
            const Icon = ICONS[i] ?? Lightbulb
            return (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <li className="flex h-full flex-col rounded-[1.25rem] bg-bg p-6 ring-1 ring-inset ring-line/10 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-accent-ink">
                      <Icon size={24} weight="duotone" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold tabular-nums text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-4 leading-relaxed">{item.body}</p>
                  {item.links.length > 0 && (
                    <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                      {item.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            to={link.href}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-tint px-3 text-sm font-semibold text-tint-ink transition-colors hover:bg-accent hover:text-white"
                          >
                            {link.label}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
