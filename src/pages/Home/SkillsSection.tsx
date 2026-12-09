import { ChartBar, Robot, Sparkle } from '@phosphor-icons/react'
import Reveal from '@/components/Reveal'
import TermText from '@/components/TermText'
import { useLang } from '@/i18n/useLang'

// 데이터 분석, AI 서비스 설계, AI 콘텐츠 순서 (비중 순)
const GROUP_ICONS = [ChartBar, Robot, Sparkle]

// bento 배치: 첫 그룹은 왼쪽 큰 네이비 타일, 나머지 둘은 오른쪽에 세로로 쌓임
const TILE_STYLES = [
  {
    layout: 'lg:col-span-7 lg:row-span-2',
    surface: 'bg-deep text-white',
    icon: 'bg-white/15 text-white',
    name: 'text-[#CFE3FF]',
    body: 'text-white/85',
    muted: 'text-white/65',
    title: 'text-white',
  },
  {
    layout: 'lg:col-span-5',
    surface: 'bg-tint ring-1 ring-inset ring-line/10',
    icon: 'bg-bg text-accent-ink',
    name: 'text-accent-ink',
    body: '',
    muted: 'text-muted',
    title: 'text-ink',
  },
  {
    layout: 'lg:col-span-5',
    surface: 'bg-surface ring-1 ring-inset ring-line/10',
    icon: 'bg-tint text-accent-ink',
    name: 'text-accent-ink',
    body: '',
    muted: 'text-muted',
    title: 'text-ink',
  },
]

export default function SkillsSection() {
  const { profile, t } = useLang()

  return (
    <section id="skills" className="section">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="mt-4 max-w-[60ch] text-lg">{t.skills.intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {profile.skillGroups.map((group, i) => {
            const Icon = GROUP_ICONS[i] ?? Sparkle
            const s = TILE_STYLES[i] ?? TILE_STYLES[2]
            const hero = i === 0
            return (
              <Reveal key={group.name} delay={i * 0.06} className={s.layout}>
                <div className={`flex h-full flex-col rounded-[1.25rem] p-6 md:p-8 ${s.surface}`}>
                  <div className="flex items-center gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.icon}`}>
                      <Icon size={24} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className={`text-lg font-bold tracking-tight md:text-xl ${s.title}`}>{group.name}</h3>
                  </div>
                  <ul className={`mt-7 grid gap-7 ${hero ? 'md:mt-auto md:grid-cols-2 md:pt-16' : ''}`}>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <TermText
                          text={item.name}
                          className={`font-semibold ${hero ? 'text-xl md:text-2xl' : ''} ${s.name}`}
                        />
                        <p className={`mt-2 text-sm leading-relaxed ${s.body}`}>{item.reason}</p>
                        <p className={`mt-2 text-sm ${s.muted}`}>
                          {t.skills.applied}: {item.usage}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
