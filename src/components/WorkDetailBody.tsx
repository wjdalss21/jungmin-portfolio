import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowSquareOut,
  LinkSimple,
  Article,
  CalendarBlank,
  ChartLineUp,
  ChatCircleText,
  ClipboardText,
  CheckCircle,
  FlowArrow,
  GithubLogo,
  Info,
  Lightbulb,
  Monitor,
  Path,
  PresentationChart,
  Question,
  RocketLaunch,
  Stack,
  Trophy,
  UserFocus,
  UsersThree,
  WarningCircle,
  Wrench,
  type Icon,
} from '@phosphor-icons/react'
import Reveal from '@/components/Reveal'
import WorkCover from '@/components/WorkCover'
import DetailToc from '@/components/DetailToc'
import FlowSteps from '@/components/FlowSteps'
import TermText from '@/components/TermText'
import WorkPlanning from '@/components/WorkPlanning'
import { Badge } from '@/components/ui/badge'
import { useLang } from '@/i18n/useLang'
import type { SlideSection, Work } from '@/types'
import { workPath } from '@/data/content'

// 발표 자료 슬라이드. 클릭하면 원본 크기로 새 탭에서 열림
function Slides({ work, section }: { work: Work; section: SlideSection }) {
  const items = work.detail?.slides?.[section]
  if (!items?.length) return null
  return (
    <div className="mt-8 grid gap-8">
      {items.map((s) => (
        <figure key={s.src} className="break-inside-avoid">
          <a href={s.src} target="_blank" rel="noreferrer" className="block">
            <img
              src={s.src}
              alt={s.caption}
              loading="lazy"
              width={1600}
              height={900}
              className="aspect-video h-auto w-full rounded-card bg-surface object-contain ring-1 ring-line/10 transition-shadow hover:ring-accent/40"
            />
          </a>
          <figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Block({
  title,
  icon: IconCmp,
  children,
  className = '',
}: {
  title: string
  icon: Icon
  children: ReactNode
  className?: string
}) {
  return (
    <Reveal className={`grid gap-4 border-t border-line/10 py-10 md:grid-cols-12 md:gap-8 md:py-12 ${className}`}>
      <h2 data-toc className="flex scroll-mt-24 items-center gap-3 self-start text-lg font-bold tracking-tight text-ink md:col-span-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent-ink">
          <IconCmp size={20} weight="duotone" aria-hidden="true" />
        </span>
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </Reveal>
  )
}

// 상세 페이지 본문 (헤더, 커버, 섹션 블록). 상세 페이지와 인쇄용 페이지가 함께 사용
export default function WorkDetailBody({ work }: { work: Work }) {
  const { t, works } = useLang()
  const reduce = useReducedMotion()
  const d = work.detail
  if (!d) return null

  const meta: { label: string; value: string; icon: Icon }[] = [
    { label: t.detail.meta.period, value: work.period, icon: CalendarBlank },
    { label: t.detail.meta.team, value: work.team, icon: UsersThree },
    { label: t.detail.meta.role, value: work.role, icon: UserFocus },
    ...(work.venue ? [{ label: t.detail.meta.venue, value: work.venue, icon: PresentationChart }] : []),
    ...(work.award ? [{ label: t.detail.meta.award, value: work.award, icon: Trophy }] : []),
  ]

  // 이미지가 적으면 넓은 캡처가 잘리지 않도록 원본 비율로 세로 배치
  const stacked = (d.gallery?.length ?? 0) < 4

  return (
    <>
      <header className="mt-10">
        <p className="text-sm font-medium text-accent-ink">{t.detail.kind[work.kind]}</p>
        <h1 className="mt-3 max-w-[22ch] text-4xl font-bold leading-[1.2] tracking-tight text-ink md:text-5xl">
          {work.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">{work.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <Badge key={tag}>
              <TermText text={tag} />
            </Badge>
          ))}
        </div>

        {(work.liveUrl || work.repoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {work.liveUrl && (
              <a href={work.liveUrl} target="_blank" rel="noreferrer" className="btn-primary group !py-2 !pr-2">
                {t.detail.live}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-on-navy/15 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-0.5">
                  <ArrowSquareOut size={14} weight="bold" aria-hidden="true" />
                </span>
              </a>
            )}
            {work.repoUrl && (
              <a href={work.repoUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                <GithubLogo size={16} weight="bold" aria-hidden="true" />
                {t.detail.repo}
              </a>
            )}
          </div>
        )}

        {work.links && work.links.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-muted">{t.detail.evidence}</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {work.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline md:min-h-0"
                  >
                    {link.label}
                    <ArrowSquareOut size={14} aria-hidden="true" />
                  </a>
                  <span className="hidden text-xs text-muted print:block">{link.url}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(work.liveUrl || work.repoUrl) && (
          <p className="mt-4 hidden text-sm text-accent-ink print:block">
            {[work.liveUrl, work.repoUrl].filter(Boolean).join('  |  ')}
          </p>
        )}

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 rounded-card bg-surface p-6 md:grid-cols-5 md:p-8">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="flex items-center gap-1.5 text-sm text-muted">
                <m.icon size={16} weight="duotone" className="text-accent-ink" aria-hidden="true" />
                {m.label}
              </dt>
              <dd className="mt-1.5 font-semibold leading-snug text-ink">{m.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 이미지 없는 커버는 태그만 반복하므로 인쇄본에서는 생략 */}
      <WorkCover
        work={work}
        size="lg"
        className={`mt-12 aspect-[16/9] w-full ${work.cover.image ? '' : 'print:hidden'}`}
      />

      {/* 데스크톱: 왼쪽 따라다니는 목차 + 오른쪽 본문. 인쇄본은 본문만 */}
      <div data-toc-root className="mt-8 lg:grid lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:gap-10 print:block">
        <aside className="hidden lg:block print:hidden">
          <DetailToc label={t.detail.toc} slug={work.slug} />
        </aside>
        <div>
        <Block title={t.detail.overview} icon={Info}>
          <div className="space-y-4 text-base leading-relaxed md:text-lg">
            {d.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Slides work={work} section="overview" />
        </Block>

        <Block title={t.detail.problem} icon={Question}>
          <ul className="space-y-3">
            {d.problem.map((p) => (
              <li key={p} className="flex gap-3 leading-relaxed">
                <Question size={18} weight="bold" className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <Slides work={work} section="problem" />
        </Block>

        <Block title={d.approachTitle ?? t.detail.approach} icon={Path}>
          <ol className="grid gap-6 sm:grid-cols-2">
            {d.approach.map((a, i) => (
              <li key={a.title} className="rounded-card bg-surface p-5 ring-1 ring-inset ring-line/10 md:p-6">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy font-display text-sm font-semibold text-on-navy">
                  {i + 1}
                </span>
                <p className="mt-4 font-bold text-ink">{a.title}</p>
                <p className="mt-2 text-sm leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ol>
          <Slides work={work} section="approach" />
        </Block>

        {d.planning && (
          <Block title={t.detail.planning} icon={ClipboardText}>
            <WorkPlanning items={d.planning} plannedLabel={t.detail.planned} />
          </Block>
        )}

        {d.flow && (
          <Block title={t.detail.flow} icon={FlowArrow}>
            <FlowSteps steps={d.flow} />
            <Slides work={work} section="flow" />
          </Block>
        )}

        {d.stack && (
          <Block title={t.detail.stack} icon={Stack}>
            {d.tools && (
              <div className="mb-8 flex flex-wrap gap-2">
                {d.tools.map((tool) => (
                  <Badge key={tool} variant="outline">
                    <TermText text={tool} />
                  </Badge>
                ))}
              </div>
            )}
            <ul className="divide-y divide-line/10">
              {d.stack.map((s) => (
                <li key={s.name} className="grid gap-2 py-5 first:pt-0 md:grid-cols-3 md:gap-6">
                  <TermText text={s.name} className="font-semibold text-accent-ink" />
                  <p className="text-sm leading-relaxed">
                    <span className="text-muted">{t.detail.reason} </span>
                    {s.reason}
                  </p>
                  <p className="text-sm leading-relaxed">
                    <span className="text-muted">{t.detail.usage} </span>
                    {s.usage}
                  </p>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {d.gallery && (
          <Block title={t.detail.gallery} icon={Monitor}>
            <div className={stacked ? 'grid gap-10' : 'grid gap-6 sm:grid-cols-2'}>
              {d.gallery.map((g) => (
                <motion.figure
                  key={g.src}
                  initial={reduce ? false : { opacity: 0, y: 48, rotateX: 12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                  style={{ transformPerspective: 1200 }}
                  className={g.portrait ? 'mx-auto w-full max-w-sm' : undefined}
                >
                  <img
                    src={g.src}
                    alt={g.caption}
                    loading="lazy"
                    width={1600}
                    height={g.portrait ? 1800 : stacked ? 1000 : 1200}
                    className={
                      stacked
                        ? 'h-auto w-full rounded-card bg-surface p-2 ring-1 ring-line/10 md:p-4'
                        : 'aspect-[4/3] w-full rounded-card bg-surface object-cover object-top ring-1 ring-line/10'
                    }
                  />
                  <figcaption className="mt-3 text-sm text-muted">{g.caption}</figcaption>
                </motion.figure>
              ))}
            </div>
          </Block>
        )}

        {d.troubleshooting && (
          <Block title={t.detail.troubleshooting} icon={Wrench}>
            <div className="space-y-6">
              {d.troubleshooting.map((ts) => (
                <section key={ts.title} className="rounded-card bg-surface p-4 ring-1 ring-inset ring-line/10 sm:p-6 md:p-8">
                  <h3 className="font-bold leading-snug text-ink">{ts.title}</h3>
                  <ol className="mt-5 grid gap-4 md:grid-cols-3">
                    {(
                      [
                        { key: 'problem', icon: WarningCircle, text: ts.problem, tone: 'text-muted' },
                        { key: 'approach', icon: Lightbulb, text: ts.approach, tone: 'text-accent-ink' },
                        { key: 'result', icon: CheckCircle, text: ts.result, tone: 'text-accent' },
                      ] as const
                    ).map((step) => (
                      <li key={step.key} className="rounded-xl bg-bg p-4">
                        <p className={`flex items-center gap-1.5 text-sm font-semibold ${step.tone}`}>
                          <step.icon size={16} weight="duotone" aria-hidden="true" />
                          {t.detail.tsSteps[step.key]}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </Block>
        )}

        {d.publications && (
          <Block title={t.detail.publications} icon={Article}>
            <ul className="space-y-6">
              {d.publications.map((p) => (
                <li key={p.title}>
                  <p className="font-semibold leading-snug text-ink">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">{p.authors}</p>
                  <p className="text-sm text-muted">
                    {p.venue}, <span className="tabular-nums">{p.date}</span>
                  </p>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline"
                    >
                      {t.detail.viewOriginal}
                      <ArrowSquareOut size={14} aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title={t.detail.results} icon={ChartLineUp}>
          <ul className="space-y-3">
            {d.results.map((r) => (
              <li key={r} className="flex gap-3 text-lg font-semibold leading-snug text-ink">
                <Trophy size={20} weight="duotone" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
          <Slides work={work} section="results" />
        </Block>

        {d.nextSteps && (
          <Block title={t.detail.nextSteps} icon={RocketLaunch}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {d.nextSteps.map((n) => (
                <li key={n.title} className="rounded-card border border-dashed border-line/25 p-6">
                  <p className="font-bold text-ink">{n.title}</p>
                  <p className="mt-2 text-sm leading-relaxed">{n.body}</p>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title={t.detail.retrospective} icon={ChatCircleText}>
          <div className="space-y-4 text-base leading-relaxed md:text-lg">
            {d.retrospective.map((r) => (
              <p key={r}>{r}</p>
            ))}
          </div>
        </Block>

        {work.related && work.related.length > 0 && (
          <Block title={t.detail.related} icon={LinkSimple}>
            <ul className="grid gap-4">
              {work.related.map((r) => {
                const target = works.find((w) => w.slug === r.slug)
                if (!target) return null
                return (
                  <li key={r.slug}>
                    <Link
                      to={workPath(target)}
                      className="group flex items-center justify-between gap-6 rounded-card bg-surface p-5 ring-1 ring-inset ring-line/10 transition-shadow hover:ring-accent/40 md:p-6"
                    >
                      <span>
                        <span className="block font-bold text-ink">{target.title}</span>
                        <span className="mt-1.5 block text-sm leading-relaxed">{r.note}</span>
                      </span>
                      <ArrowRight size={20} weight="bold" className="shrink-0 text-accent-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Block>
        )}
        </div>
      </div>
    </>
  )
}
