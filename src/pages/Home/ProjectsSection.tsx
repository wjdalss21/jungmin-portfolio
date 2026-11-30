import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CalendarBlank,
  ChartBar,
  LockSimple,
  MagnifyingGlass,
  Robot,
  SquaresFour,
  Trophy,
  type Icon,
} from '@phosphor-icons/react'
import Reveal from '@/components/Reveal'
import WorkCover from '@/components/WorkCover'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FEATURED_ORDER, workPath } from '@/data/content'
import { useLang } from '@/i18n/useLang'
import type { Work, WorkCategory } from '@/types'

const FILTERS: { key: 'all' | WorkCategory; icon: Icon }[] = [
  { key: 'all', icon: SquaresFour },
  { key: 'ai', icon: Robot },
  { key: 'data', icon: ChartBar },
  { key: 'ux', icon: MagnifyingGlass },
]

function WorkMeta({ work }: { work: Work }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
      <span className="inline-flex items-center gap-1.5 tabular-nums">
        <CalendarBlank size={16} weight="duotone" aria-hidden="true" />
        {work.period}
      </span>
      {work.award && (
        <Badge variant="award">
          <Trophy size={14} weight="duotone" aria-hidden="true" />
          {work.award}
        </Badge>
      )}
    </div>
  )
}

function FeaturedCard({ work }: { work: Work }) {
  const { t } = useLang()
  // 한 줄에 프로젝트 하나: 왼쪽 커버(이중 테두리) + 오른쪽 설명. 모바일은 커버 위, 설명 아래
  const body = (
    <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
      {/* 이중 테두리: 바깥 껍데기(22px) 안에 커버(16px), 간격 6px로 모서리를 동심원으로 맞춤 */}
      <div className="rounded-[22px] bg-line/[0.04] p-1.5 ring-1 ring-inset ring-line/10 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-30px_rgb(0_60_160/0.45)] md:col-span-7">
        <WorkCover work={work} size="lg" className="h-52 w-full sm:h-64 md:h-72 lg:h-80" />
      </div>
      <div className="md:col-span-5">
        <WorkMeta work={work} />
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink md:text-3xl">{work.title}</h3>
        <p className="mt-3 leading-relaxed">{work.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
          {work.isPrivate ? (
            <>
              <LockSimple size={16} aria-hidden="true" />
              {t.projects.private}
            </>
          ) : (
            <>
              {t.projects.view}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </p>
      </div>
    </div>
  )

  if (work.isPrivate || !work.detail) return <div>{body}</div>
  return (
    <Link to={workPath(work)} className="group block">
      {body}
    </Link>
  )
}

function MoreCard({ work }: { work: Work }) {
  return (
    <Link
      to={workPath(work)}
      className="group flex h-full flex-col rounded-card bg-surface p-6 ring-1 ring-inset ring-line/10 transition-transform duration-300 hover:-translate-y-1"
    >
      <WorkMeta work={work} />
      <h4 className="mt-4 text-lg font-bold leading-snug tracking-tight text-ink">{work.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed">{work.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {work.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </Link>
  )
}

export default function ProjectsSection() {
  const { works, t } = useLang()
  const rank = (slug: string) => {
    const i = FEATURED_ORDER.indexOf(slug)
    return i === -1 ? FEATURED_ORDER.length : i
  }
  const featured = works
    .filter((w) => w.kind === 'project' && w.featured)
    .sort((a, b) => rank(a.slug) - rank(b.slug))
  const more = works.filter((w) => w.kind === 'project' && !w.featured)

  return (
    <section id="projects" className="section border-t border-line/10">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="mt-4 max-w-[60ch] text-lg">{t.projects.intro}</p>
        </Reveal>

        <div className="mt-10 divide-y divide-line/10 md:mt-14">
          {featured.map((work) => (
            <Reveal key={work.slug} className="py-10 first:pt-0 md:py-14">
              <FeaturedCard work={work} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 md:mt-24">
          <Tabs defaultValue="all">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-bold tracking-tight text-ink">{t.projects.more}</h3>
              {/* 모바일은 한 줄 가로 스크롤, 데스크톱은 기본 배치 */}
              <TabsList
                aria-label={t.projects.more}
                className="no-scrollbar -mx-4 w-[calc(100%+2rem)] flex-nowrap justify-start overflow-x-auto rounded-none bg-transparent px-4 ring-0 md:mx-0 md:w-auto md:rounded-full md:bg-surface md:px-1 md:ring-1"
              >
                {FILTERS.map(({ key, icon: FilterIcon }) => (
                  <TabsTrigger key={key} value={key}>
                    <FilterIcon size={16} weight="duotone" aria-hidden="true" />
                    {t.projects.filters[key]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {FILTERS.map(({ key }) => {
              const list = key === 'all' ? more : more.filter((w) => w.category === key)
              return (
                <TabsContent key={key} value={key}>
                  {/* 모바일은 옆으로 넘겨 보는 카드 행, 태블릿부터 그리드 */}
                  <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
                    {list.map((work) => (
                      <li key={work.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
                        <MoreCard work={work} />
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              )
            })}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}
