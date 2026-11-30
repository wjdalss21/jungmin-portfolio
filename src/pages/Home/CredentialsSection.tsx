import { Briefcase, Certificate, Trophy, type Icon } from '@phosphor-icons/react'
import Reveal from '@/components/Reveal'
import { useLang } from '@/i18n/useLang'

function GroupTitle({ icon: IconCmp, children }: { icon: Icon; children: string }) {
  return (
    <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
      <IconCmp size={18} weight="duotone" className="text-accent-ink" aria-hidden="true" />
      {children}
    </h3>
  )
}

// 윗줄: 수상(넓게) + 자격증 타일 / 아랫줄: 경력과 활동을 전체 폭으로, 맡은 일을 세부 항목으로 풀어 씀
export default function CredentialsSection() {
  const { profile, t } = useLang()

  return (
    <section id="credentials" className="section border-t border-line/10">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">{t.credentials.title}</h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <GroupTitle icon={Trophy}>{t.credentials.awards}</GroupTitle>
            {/* 날짜 칸은 가장 긴 날짜 폭에 맞춰 늘어나고(max-content), subgrid로 모든 줄의 제목 시작점을 맞춤 */}
            <ol className="mt-6 grid grid-cols-[max-content_1fr] gap-x-5 divide-y divide-line/10 border-y border-line/10 md:gap-x-8">
              {profile.awards.map((award) => (
                <li
                  key={award.title}
                  className={`col-span-2 grid grid-cols-subgrid items-baseline py-6 ${
                    // 강조 행: 음수 여백과 같은 크기의 안쪽 여백으로 정렬은 유지한 채 배경만 넓힘
                    award.highlight ? 'relative -mx-4 my-2 rounded-2xl border-0 bg-tint px-4' : ''
                  }`}
                >
                  {award.highlight && <span className="shine-border" aria-hidden="true" />}
                  <span className="whitespace-nowrap font-display text-xl font-semibold tabular-nums text-accent sm:text-2xl md:text-3xl">
                    {award.date}
                  </span>
                  <div>
                    <p className="text-lg font-semibold leading-snug text-ink">{award.title}</p>
                    <p className="mt-1 text-sm text-muted">{award.issuer}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <GroupTitle icon={Certificate}>{t.credentials.certificates}</GroupTitle>
            <ul className="mt-6 grid gap-3">
              {profile.certificates.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-center justify-between gap-4 rounded-xl bg-surface px-5 py-4 ring-1 ring-inset ring-line/10"
                >
                  <div className="min-w-0">
                    <p className="font-display text-xl font-semibold leading-tight text-ink">{cert.title}</p>
                    <p className="mt-1 text-xs text-muted">
                      {cert.issuer}
                      {cert.note && <> · {cert.note}</>}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-muted">{cert.date}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <GroupTitle icon={Briefcase}>{t.credentials.activities}</GroupTitle>
          <ul className="mt-6 divide-y divide-line/10 border-y border-line/10">
            {profile.activities.map((act) => (
              <li key={act.title} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="text-lg font-semibold leading-snug text-ink">{act.title}</p>
                  <p className="mt-1 text-sm tabular-nums text-muted">{act.date}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[65ch] leading-relaxed">{act.issuer}</p>
                  {act.details && (
                    <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                      {act.details.map((d) => (
                        <li key={d.label} className="border-l-2 border-accent/40 pl-4">
                          <p className="font-semibold text-ink">{d.label}</p>
                          <p className="mt-1.5 text-sm leading-relaxed">{d.body}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
