import { Fragment, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

interface WordProps {
  progress: MotionValue<number>
  range: [number, number]
  accent: boolean
  children: string
}

function Word({ progress, range, accent, children }: WordProps) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className={`inline-block ${accent ? 'text-accent-ink' : ''}`}>
      {children}
    </motion.span>
  )
}

// 스크롤에 맞춰 단어가 순서대로 진해지는 제목 (따옴표로 감싼 구절은 포인트 컬러)
export default function ScrollHighlightText({ lines, className }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.4'] })

  const words = lines.map((line) => line.split(' '))
  const total = words.flat().length
  let index = 0
  let quoted = false

  return (
    <h2 ref={ref} className={className}>
      {words.map((lineWords, li) => (
        <span key={li} className="block">
          {lineWords.map((word, wi) => {
            const start = index / total
            const end = (index + 1) / total
            index += 1
            // 여는 따옴표부터 닫는 따옴표까지를 강조 구간으로 처리
            if (word.includes('“')) quoted = true
            const accent = quoted
            if (word.includes('”')) quoted = false
            return (
              <Fragment key={`${li}-${wi}`}>
                {wi > 0 && ' '}
                {reduce ? (
                  <span className={accent ? 'text-accent-ink' : ''}>{word}</span>
                ) : (
                  <Word progress={scrollYProgress} range={[start, end]} accent={accent}>
                    {word}
                  </Word>
                )}
              </Fragment>
            )
          })}
        </span>
      ))}
    </h2>
  )
}
