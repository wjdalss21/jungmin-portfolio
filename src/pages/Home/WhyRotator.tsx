import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { useLang } from '../../i18n/useLang'

const TYPE_MS = 70 // 글자 하나 타이핑 간격
const HOLD_MS = 2600 // 다 친 뒤 다음 질문까지 머무는 시간
const START_DELAY_MS = 300 // 이전 질문 퇴장 애니메이션(0.25초) 뒤에 타이핑 시작

interface WhyRotatorProps {
  index: number
  onIndexChange: (index: number) => void
}

// 프로젝트의 출발 질문을 타이핑 효과로 순환 노출. 호버·포커스 중에는 다음 질문으로 넘어가지 않음
export default function WhyRotator({ index, onIndexChange }: WhyRotatorProps) {
  const { profile, t } = useLang()
  const questions = profile.whyQuestions
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [typed, setTyped] = useState(0)
  const chars = Array.from(questions[index % questions.length].question)
  const done = typed >= chars.length

  // 질문이 바뀌면 처음부터 한 글자씩 타이핑
  useEffect(() => {
    if (reduce) return
    setTyped(0)
    let id = 0
    // 이전 질문이 사라지는 동안(0.25초)은 기다렸다가 첫 글자부터 시작
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        setTyped((n) => {
          if (n + 1 >= chars.length) window.clearInterval(id)
          return n + 1
        })
      }, TYPE_MS)
    }, START_DELAY_MS)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(id)
    }
  }, [reduce, index, chars.length])

  // 다 친 뒤 잠시 머물렀다가 다음 질문으로
  useEffect(() => {
    if (reduce || paused || !done) return
    const id = window.setTimeout(() => onIndexChange((index + 1) % questions.length), HOLD_MS)
    return () => window.clearTimeout(id)
  }, [reduce, paused, done, index, questions.length, onIndexChange])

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
              <div className="min-w-0">
              <p className="text-lg font-semibold leading-snug text-ink sm:text-xl md:text-2xl">
                <span className="sr-only">{current.question}</span>
                <span aria-hidden="true">
                  {chars.slice(0, typed).join('')}
                  <motion.span
                    className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-accent"
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
                  />
                </span>
              </p>
              <motion.p
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink"
                initial={{ opacity: 0 }}
                animate={{ opacity: done ? 1 : 0 }}
                transition={{ duration: 0.3 }}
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
