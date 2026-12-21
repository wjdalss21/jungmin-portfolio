import { useEffect, type ReactNode } from 'react'
import { Cursor, DotsThreeVertical, GithubLogo, MagnifyingGlass } from '@phosphor-icons/react'
import { useLang } from '@/i18n/useLang'
import { FEATURED_ORDER, workPath } from '@/data/content'
import type { Work } from '@/types'

// 가로(A4 landscape) 요약본: /print-deck?lang=ko 로만 접근, 메뉴에는 연결하지 않음
const SITE = 'wjdalss21.github.io/jungmin-portfolio'

// 요약본 안에서 같은 내용이 두 번 나오지 않도록 생략할 항목 (사이트에는 그대로 표시)
// - 그 외 프로젝트: '연구와 발표'에 이미 있는 연구
const SKIP_OTHER_WORKS = new Set(['pm-accident'])
// - 경력 상세: 대표 프로젝트 카드나 연구 목록과 겹치는 항목
const SKIP_ACTIVITY_DETAILS = new Set([
  '오리지널 IP 채널 운영',
  'Original IP channels',
  '개인형 이동장치(PM) 사고 분석',
  'Personal mobility (PM) accident analysis',
  '맞춤형 도슨트 AI 연구',
  'Personalized docent AI research',
  '기업·대학 공동연구',
  'Industry and university joint research',
])

const TONE: Record<Work['cover']['tone'], string> = {
  navy: 'bg-deep text-white',
  accent: 'bg-accent text-white',
  mint: 'bg-tint text-tint-ink',
  paper: 'bg-surface text-ink',
}

function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`deck-page relative overflow-hidden px-14 py-12 ${className}`}>{children}</section>
}

function PageTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-7 flex items-baseline gap-4">
      <h2 className="text-[26px] font-bold tracking-tight text-ink">{children}</h2>
      {sub && <p className="text-[13px] text-muted">{sub}</p>}
    </div>
  )
}

function ProjectCard({ work }: { work: Work }) {
  return (
    <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl bg-bg ring-1 ring-inset ring-line/10">
      <div className={`relative h-[168px] shrink-0 ${TONE[work.cover.tone]}`}>
        {work.cover.image ? (
          <img
            src={work.cover.image}
            alt=""
            className="h-full w-full object-cover"
            style={{ objectPosition: work.cover.imagePosition ?? 'top' }}
          />
        ) : (
          <div className="flex h-full flex-col justify-end p-5">
            <p className="font-display text-[19px] font-semibold leading-tight">{work.tags.slice(0, 3).join(' · ')}</p>
          </div>
        )}
        {work.award && (
          <span className="absolute left-3 top-3 rounded-full bg-bg/95 px-2.5 py-1 text-[11px] font-semibold text-accent-ink">
            {work.award}
          </span>
        )}
      </div>
      <div className="flex min-h-0 flex-1 flex-col px-5 py-4">
        <p className="text-[11px] tabular-nums text-muted">
          {work.period} · {work.role}
        </p>
        <h3 className="mt-1 text-[16px] font-bold leading-snug text-ink">{work.title}</h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{work.summary}</p>
        <p className="mt-auto pt-2 text-[10.5px] text-muted">
          {SITE}
          {workPath(work)}
        </p>
      </div>
    </article>
  )
}

export default function PrintDeck() {
  const { profile: p, works, lang } = useLang()
  const ko = lang === 'ko'

  useEffect(() => {
    document.querySelectorAll('img').forEach((img) => {
      img.loading = 'eager'
    })
  }, [])

  const featured = works
    .filter((w) => w.kind === 'project' && w.featured)
    .sort((a, b) => FEATURED_ORDER.indexOf(a.slug) - FEATURED_ORDER.indexOf(b.slug))
  const others = works.filter((w) => !w.featured && !SKIP_OTHER_WORKS.has(w.slug))

  return (
    <div className="deck">
      {/* 1. 표지: 진한 파랑 한 면, PORTFOLIO 타이틀 + 이름 검색창 + 사이트 링크 */}
      <section className="deck-page relative overflow-hidden bg-[#0047AB] text-white">
        <p className="absolute left-10 top-8 text-[24px] font-medium">2026</p>

        <div className="absolute left-[72px] top-[168px] w-[640px]">
          <p className="text-[24px] font-medium">{ko ? 'AI 서비스 기획 & AX' : 'AI Service Planning & AX'}</p>
          <p className="mt-1 text-[112px] font-extrabold leading-[0.95] tracking-[-0.01em]">PORTFOLIO</p>
          <div className="relative mt-4 h-[2px] w-[460px] bg-white">
            <span className="absolute -right-1 -top-[3px] h-2 w-2 rounded-full bg-white" />
          </div>

          <div className="mt-6 flex h-[46px] w-[250px] items-center rounded-full bg-[#E9ECF1] px-4 text-ink">
            <MagnifyingGlass size={18} className="text-muted" aria-hidden="true" />
            <p className="flex-1 text-center text-[24px] font-extrabold tracking-[0.25em]">{p.name}</p>
            <DotsThreeVertical size={20} weight="bold" className="text-muted" aria-hidden="true" />
          </div>
          <a href={p.github} className="mt-3 flex items-center gap-2.5 pl-3 text-[16px] tracking-wide">
            <GithubLogo size={24} weight="fill" aria-hidden="true" />@wjdalss21
          </a>

          <h1 className="mt-8 whitespace-nowrap text-[30px] font-bold tracking-tight">
            {ko ? '데이터로 문제를 찾고, AI로 해결방법을 설계합니다' : p.headline.join(' ')}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-white/90">
            {ko ? '사용자 데이터를 분석해 문제를 정의하고,' : p.intro}
            {ko && <br />}
            {ko && 'AI 기능을 활용하여 실제로 써 볼 수 있는 화면까지 기획합니다'}
          </p>
        </div>

        <a
          href={`https://${SITE}/`}
          className="absolute bottom-12 left-[64px] flex items-center gap-4 rounded-full bg-white py-2.5 pl-5 pr-6 text-ink"
        >
          <span className="text-[15px] font-bold text-[#0047AB]">{ko ? '포트폴리오 사이트 바로가기' : 'Visit portfolio site'}</span>
          <span className="text-[15px]">https://{SITE}/</span>
          <Cursor size={26} weight="fill" className="absolute -bottom-3 -right-3 text-ink" aria-hidden="true" />
        </a>

      </section>

      {/* 2. 소개 + 핵심 역량 */}
      <Page>
        <div className="grid h-full grid-cols-12 gap-10">
          <div className="col-span-5">
            <h2 className="text-[26px] font-bold leading-snug tracking-tight text-ink">
              <span className="text-accent-ink">{p.aboutTitle[0]}</span>
              <br />
              {p.aboutTitle[1]}
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-ink-soft">
              {p.aboutParagraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="col-span-7">
            <h2 className="text-[20px] font-bold tracking-tight text-ink">{p.competencies.title}</h2>
            <p className="mt-1 text-[13px] text-muted">{p.competencies.intro}</p>
            <ol className="mt-5 space-y-3">
              {p.competencies.items.map((c, i) => (
                <li key={c.title} className="rounded-2xl bg-surface px-5 py-4">
                  <p className="flex items-baseline gap-3">
                    <span className="font-display text-[13px] font-semibold text-accent">0{i + 1}</span>
                    <span className="text-[15px] font-bold text-ink">{c.title}</span>
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{c.body}</p>
                  <p className="mt-2 text-[11px] font-semibold text-accent-ink">
                    {c.links.map((l) => l.label).join(' · ')}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Page>

      {/* 3~4. 대표 프로젝트 (페이지당 4개) */}
      {[0, 4].map((start, i) => (
        <Page key={start} className="bg-surface">
          <div className="flex h-full flex-col">
            <PageTitle sub={ko ? `대표 프로젝트 ${i + 1}/2` : `Featured projects ${i + 1}/2`}>
              {ko ? '프로젝트' : 'Projects'}
            </PageTitle>
            <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-4">
              {featured.slice(start, start + 4).map((w) => (
                <ProjectCard key={w.slug} work={w} />
              ))}
            </div>
          </div>
        </Page>
      ))}

      {/* 5. 연구와 발표 + 그 외 프로젝트 */}
      <Page>
        <div className="grid h-full grid-cols-12 gap-10">
          <div className="col-span-7">
            <PageTitle>{ko ? '연구와 발표' : 'Research'}</PageTitle>
            <ul className="divide-y divide-line/10 border-y border-line/10">
              {p.publications.map((pub) => (
                <li key={pub.title} className="grid grid-cols-[64px_1fr] gap-4 py-3.5">
                  <span className="font-display text-[15px] font-semibold text-accent">{pub.year}</span>
                  <div>
                    <p className="text-[13.5px] font-semibold leading-snug text-ink">
                      {pub.title}
                      {pub.note && (
                        <span className="ml-2 rounded-full bg-tint px-2 py-0.5 text-[10.5px] font-semibold text-tint-ink">
                          {pub.note}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-[11.5px] text-muted">
                      {pub.venue}, {pub.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-5">
            <PageTitle>{ko ? '그 외 프로젝트' : 'More work'}</PageTitle>
            <ul className="space-y-3">
              {others.map((w) => (
                <li key={w.slug} className="rounded-2xl bg-surface px-5 py-3.5">
                  <p className="text-[11px] tabular-nums text-muted">
                    {w.period}
                    {w.award && <span className="ml-2 font-semibold text-accent-ink">{w.award}</span>}
                  </p>
                  <p className="mt-0.5 text-[14px] font-bold leading-snug text-ink">{w.title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">{w.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Page>

      {/* 6. 경력과 활동 */}
      <Page>
        <PageTitle>{ko ? '경력과 활동' : 'Experience'}</PageTitle>
        <div className="grid grid-cols-2 gap-8">
          {p.activities.map((a) => (
            <div key={a.title}>
              <p className="text-[19px] font-bold text-ink">{a.title}</p>
              <p className="mt-0.5 text-[13px] tabular-nums text-muted">{a.date}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{a.issuer}</p>
              {a.details && (
                <ul className="mt-5 space-y-4">
                  {a.details.filter((d) => !SKIP_ACTIVITY_DETAILS.has(d.label)).map((d) => (
                    <li key={d.label} className="border-l-2 border-accent/40 pl-4">
                      <p className="text-[14.5px] font-semibold text-ink">{d.label}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{d.body}</p>
                    </li>
                  ))}
                </ul>
              )}
              {a.details?.some((d) => SKIP_ACTIVITY_DETAILS.has(d.label)) && (
                <p className="mt-4 text-[12.5px] text-muted">
                  {ko ? '관련 프로젝트와 연구 성과는 3~5쪽에 정리했습니다.' : 'Related projects and research are on pages 3 to 5.'}
                </p>
              )}
            </div>
          ))}
        </div>
      </Page>

      {/* 7. 기술 스택 + 수상·자격 + 연락처 */}
      <Page>
        <div className="flex h-full flex-col">
          <PageTitle>{ko ? '기술 스택' : 'Tech stack'}</PageTitle>
          <div className="grid grid-cols-3 gap-4">
            {p.skillGroups.map((g) => (
              <div key={g.name} className="rounded-2xl bg-surface px-5 py-4">
                <p className="text-[14px] font-bold text-ink">{g.name}</p>
                <ul className="mt-3 space-y-3">
                  {g.items.map((it) => (
                    <li key={it.name}>
                      <p className="text-[13px] font-semibold text-accent-ink">{it.name}</p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">{it.reason}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-12 gap-10">
            <div className="col-span-7">
              <p className="mb-3 text-[16px] font-bold text-ink">{ko ? '수상' : 'Awards'}</p>
              <ul className="divide-y divide-line/10 border-y border-line/10">
                {p.awards.map((a) => (
                  <li key={a.title} className="grid grid-cols-[72px_1fr] gap-3 py-2.5">
                    <span className="font-display text-[13px] font-semibold tabular-nums text-accent">{a.date}</span>
                    <div>
                      <p className={`text-[13px] font-semibold ${a.highlight ? 'text-accent-ink' : 'text-ink'}`}>{a.title}</p>
                      <p className="text-[11px] text-muted">{a.issuer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-5">
              <p className="mb-3 text-[16px] font-bold text-ink">{ko ? '자격증' : 'Certificates'}</p>
              <ul className="divide-y divide-line/10 border-y border-line/10">
                {p.certificates.map((c) => (
                  <li key={c.title} className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-display text-[14px] font-semibold text-ink">{c.title}</p>
                      <p className="text-[11px] text-muted">
                        {c.issuer}
                        {c.note && <> · {c.note}</>}
                      </p>
                    </div>
                    <span className="text-[12px] tabular-nums text-muted">{c.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between rounded-2xl bg-accent px-7 py-5 text-white">
            <p className="text-[16px] font-bold">{p.contactTitle}</p>
            <p className="text-[13px]">
              {p.email} · {SITE}
            </p>
          </div>
        </div>
      </Page>
    </div>
  )
}
