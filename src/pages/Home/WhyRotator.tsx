import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { useLang } from '../../i18n/useLang'

const INTERVAL_MS = 4000
const EASE = [0.16, 1, 0.3, 1] as const

interface WhyRotatorProps {
  index: number
  onIndexChange: (index: number) => void
}

// 프로젝트의 출발 질문을 단어 단위로 순환 노출. 호버·포커스 중에는 멈춤
export default function WhyRotator({ index, onIndexChange }: WhyRotatorProps) {
  const { profile, works, t } = useLang()
  const questions = profile.whyQuestions
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const id = window.setTimeout(() => onIndexChange((index + 1) % questions.length), INTERVAL_MS)
    return () => window.clearTimeout(id)
  }, [reduce, paused, index, questions.length, onIndexChange])

  if (reduce) {
    return (
      <ul className="space-y-3">
        {questions.map((q) => (
          <li key={q.href}>
            <Link to={q.href} className="text-lg font-semibold text-ink hover:text-accent-ink">
              {q.question}
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  const current = questions[index % questions.length]
  // 질문과 연결된 프로젝트의 커버를 썸네일로 사용
  const linked = works.find((w) => current.href.endsWith(`/${w.slug}`))

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* 모든 질문의 투명한 사본을 같은 칸에 겹쳐 가장 긴 질문 높이를 확보: 질문이 바뀌어도 아래 내용이 밀리지 않음 */}
      <div className="relative grid" aria-live="polite">
        {questions.map((q) => (
          <div key={q.href} aria-hidden="true" className="invisible col-start-1 row-start-1 flex items-start gap-4">
            <span className="mt-1 hidden h-14 w-14 shrink-0 sm:block md:h-16 md:w-16" />
            <div className="min-w-0">
              <p className="text-lg font-semibold leading-snug sm:text-xl md:text-2xl">{q.question}</p>
              <p className="mt-2 text-sm font-semibold leading-5">{t.hero.answer(q.project)}</p>
            </div>
          </div>
        ))}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.question}
            className="col-start-1 row-start-1"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
          >
            <Link to={current.href} className="group flex cursor-pointer items-start gap-4">
              {linked && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.8, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="mt-1 hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-line/10 transition-transform duration-300 group-hover:-rotate-3 sm:block md:h-16 md:w-16"
                >
                  {linked.cover.image ? (
                    <img
                      src={linked.cover.image}
                      alt=""
                      width={64}
                      height={64}
                      style={{ objectPosition: linked.cover.imagePosition ?? 'top' }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center bg-[#464B71] font-display text-xl font-semibold text-[#7CD5C7]">
                      {linked.title.charAt(0)}
                    </span>
                  )}
                </motion.span>
              )}
              <div className="min-w-0">
              <p className="text-lg font-semibold leading-snug text-ink sm:text-xl md:text-2xl">
                {current.question.split(' ').map((word, i) => (
                  <Fragment key={`${word}-${i}`}>
                    {i > 0 && ' '}
                    <motion.span
                      className="inline-block"
                      initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                    >
                      {word}
                    </motion.span>
                  </Fragment>
                ))}
              </p>
              <motion.p
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {t.hero.answer(current.project)}
                <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </motion.p>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 막대는 작지만 누르는 영역은 44px 확보, 음수 여백으로 레이아웃 높이는 유지 */}
      <div className="-mb-1.5 -ml-2.5 mt-1 flex" role="group" aria-label={t.hero.pickerAria}>
        {questions.map((q, i) => (
          <button
            key={q.href}
            type="button"
            aria-pressed={i === index}
            aria-label={t.hero.pickAria(i + 1)}
            onClick={() => onIndexChange(i)}
            className="group flex h-11 min-w-[44px] cursor-pointer items-center justify-center px-1"
          >
            <span
              className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                i === index ? 'w-8 bg-accent' : 'w-3 bg-line/20 group-hover:bg-line/40'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
