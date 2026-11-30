import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

// 상세 페이지 상단(메뉴 바로 아래) 읽기 진행 막대
export default function ReadingProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      className="fixed left-0 right-0 top-16 z-30 h-0.5 origin-left bg-accent print:hidden"
    />
  )
}
