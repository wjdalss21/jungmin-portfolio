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

// 수상은 왼쪽에 크게, 자격증은 작은 타일, 경력과 활동은 압축 목록으로 위계를 나눔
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
            <ol className="mt-6 divide-y divide-line/10 border-y border-line/10">
              {profile.awards.map((award) => (
                <li key={award.title} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 py-6 md:grid-cols-[7rem_1fr]">
                  <span className="font-display text-2xl font-semibold tabular-nums text-accent md:text-3xl">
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

          <div className="space-y-12 lg:col-span-5">
            <Reveal delay={0.06}>
              <GroupTitle icon={Certificate}>{t.credentials.certificates}</GroupTitle>
              <ul className="mt-6 grid grid-cols-3 gap-3">
                {profile.certificates.map((cert) => (
                  <li key={cert.title} className="rounded-xl bg-surface p-4 ring-1 ring-inset ring-line/10">
                    <p className="font-display text-xl font-semibold leading-tight text-ink">{cert.title}</p>
                    <p className="mt-2 text-xs tabular-nums text-muted">{cert.date}</p>
                    {cert.note && <p className="mt-1 text-xs text-muted">{cert.note}</p>}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <GroupTitle icon={Briefcase}>{t.credentials.activities}</GroupTitle>
              <ul className="mt-6 space-y-4">
                {profile.activities.map((act) => (
                  <li key={act.title} className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug text-ink">{act.title}</p>
                      <p className="text-sm text-muted">{act.issuer}</p>
                    </div>
                    <span className="shrink-0 text-sm tabular-nums text-muted">{act.date}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
