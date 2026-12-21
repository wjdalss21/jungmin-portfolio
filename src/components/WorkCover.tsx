import { Trophy } from '@phosphor-icons/react'
import type { CoverTone, Work } from '../types'

// 커버 면 색 (블루 계열 토큰)
const TONE_CLASS: Record<CoverTone, string> = {
  navy: 'bg-deep text-white',
  accent: 'bg-accent text-white',
  mint: 'bg-tint text-tint-ink',
  paper: 'bg-surface text-ink ring-1 ring-inset ring-line/10',
}

interface WorkCoverProps {
  work: Work
  className?: string
  size?: 'lg' | 'md'
}

export default function WorkCover({ work, className = '', size = 'md' }: WorkCoverProps) {
  const { cover } = work

  if (cover.image) {
    return (
      <div className={`overflow-hidden rounded-card ${TONE_CLASS[cover.tone]} ${className}`}>
        <img
          src={cover.image}
          alt={cover.imageAlt ?? work.title}
          loading="lazy"
          width={1600}
          height={1000}
          style={{ objectPosition: cover.imagePosition ?? 'top' }}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    )
  }

  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-card p-6 md:p-8 ${TONE_CLASS[cover.tone]} ${className}`}
      aria-hidden="true"
    >
      {/* 수상·성과가 있으면 커버 위쪽에 크게 표시 */}
      {work.award ? (
        <p className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
          <Trophy size={30} weight="duotone" />
          {work.award}
        </p>
      ) : (
        <span />
      )}
      <ul
        className={`space-y-1 font-bold leading-[1.15] tracking-tight transition-transform duration-700 group-hover:-translate-y-1 ${
          size === 'lg' ? 'text-3xl lg:text-4xl' : 'text-2xl md:text-3xl'
        }`}
      >
        {work.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  )
}
