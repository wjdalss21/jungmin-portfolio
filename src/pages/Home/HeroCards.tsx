import { useEffect, type RefObject } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { img } from '@/data/assets'

interface CardSpec {
  src: string
  // 위치·크기 (반응형 클래스)
  place: string
  rotate: number
  // 마우스 시차 이동량(px): 클수록 앞에 있는 느낌
  depth: number
  // 둥실 떠다니는 폭(px)과 주기(초)
  float: number
  period: number
}

// 실제 프로젝트 화면을 비스듬히 띄운 카드들. 화면 가장자리에 걸쳐 배치해 가운데 카드를 가리지 않음
const CARDS: CardSpec[] = [
  {
    src: 'mithril-home.webp',
    place: 'right-[-14%] top-[6%] w-[62%] sm:w-[46%] lg:right-[-6%] lg:top-[9%] lg:w-[34%]',
    rotate: 9,
    depth: 26,
    float: 10,
    period: 7,
  },
  {
    src: 'talkyowl-cover.webp',
    place: 'hidden lg:block lg:right-[3%] lg:bottom-[8%] lg:w-[28%]',
    rotate: -7,
    depth: 40,
    float: 12,
    period: 8.5,
  },
  {
    src: 'infit-home.png',
    place: 'left-[-18%] bottom-[-4%] w-[58%] sm:w-[40%] lg:left-[-5%] lg:bottom-[-6%] lg:w-[26%]',
    rotate: -11,
    depth: 18,
    float: 8,
    period: 9,
  },
  {
    src: 'docent-hero.webp',
    place: 'hidden md:block md:left-[44%] md:top-[-4%] md:w-[16%] lg:left-[49%] lg:top-[-3%] lg:w-[13%]',
    rotate: 14,
    depth: 32,
    float: 9,
    period: 7.5,
  },
]

const SPRING = { type: 'spring', stiffness: 90, damping: 16 } as const

function FloatingCard({ spec, index, px, py }: { spec: CardSpec; index: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const x = useTransform(px, (v) => v * spec.depth)
  const y = useTransform(py, (v) => v * spec.depth)

  // 바깥: 마우스 시차 / 가운데: 등장(날아와 내려앉음) / 안쪽: 둥실 떠다님. 각자 다른 레이어라 값이 충돌하지 않음
  return (
    <motion.div className={`absolute ${spec.place}`} style={reduce ? undefined : { x, y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 160, rotate: spec.rotate + 18, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, rotate: spec.rotate, scale: 1 }}
        transition={{ ...SPRING, delay: 0.15 + index * 0.12 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -spec.float, 0] }}
          transition={{ duration: spec.period, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
          className="rounded-2xl bg-white/90 p-1.5 shadow-[0_30px_60px_-24px_rgb(0_30_90/0.55)] ring-1 ring-white/60"
        >
          <img
            src={img(spec.src)}
            alt=""
            width={800}
            height={500}
            className="block aspect-[16/10] w-full rounded-xl object-cover object-top"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// 무대 위 마우스 위치를 -1~1로 정규화해 카드별 시차 이동에 사용 (motion value라 리렌더 없음)
export default function HeroCards({ stageRef }: { stageRef: RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 60, damping: 18 })
  const py = useSpring(rawY, { stiffness: 60, damping: 18 })

  useEffect(() => {
    const stage = stageRef.current
    if (reduce || !stage) return
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      rawX.set(((e.clientX - r.left) / r.width - 0.5) * 2)
      rawY.set(((e.clientY - r.top) / r.height - 0.5) * 2)
    }
    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, stageRef, rawX, rawY])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 print:hidden">
      {CARDS.map((spec, i) => (
        <FloatingCard key={spec.src} spec={spec} index={i} px={px} py={py} />
      ))}
    </div>
  )
}
