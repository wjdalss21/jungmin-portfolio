import { motion, useReducedMotion, type Variants } from 'motion/react'

const SPRING = { type: 'spring', stiffness: 260, damping: 26 } as const

// 흐름도: 화면에 들어오면 단계가 순서대로 켜지고 단계 사이 연결선이 그려짐
const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.16 } } }
const stepVariants: Variants = {
  hidden: { opacity: 0.25, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: SPRING },
}
const lineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
}

export default function FlowSteps({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion()

  return (
    <motion.ol
      variants={listVariants}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center md:gap-y-3"
    >
      {steps.map((step, i) => {
        const last = i === steps.length - 1
        return (
          <li key={step} className="flex flex-col items-start md:flex-row md:items-center">
            <motion.span
              variants={stepVariants}
              className={`inline-flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-sm font-semibold ${
                last ? 'bg-[#118AB2] text-[#F2F2ED]' : 'bg-mint/25 text-ink'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full font-display text-xs ${
                  last ? 'bg-[#F2F2ED]/20' : 'bg-bg text-accent-ink'
                }`}
              >
                {i + 1}
              </span>
              {step}
            </motion.span>
            {!last && (
              <motion.span
                variants={lineVariants}
                aria-hidden="true"
                className="ml-5 h-3 w-px origin-top bg-accent/40 md:mx-1.5 md:ml-1.5 md:h-px md:w-6 md:origin-left"
              />
            )}
          </li>
        )
      })}
    </motion.ol>
  )
}
