import { useEffect, type ReactNode, type RefObject } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'

interface ShapeSpec {
  id: string
  // 위치·크기 (반응형 클래스)
  place: string
  rotate: number
  // 마우스 시차 이동량(px): 클수록 앞에 있는 느낌
  depth: number
  // 둥실 떠다니는 폭(px)과 주기(초)
  float: number
  period: number
  content: ReactNode
}

// 반투명 흰 종이 위에 내용 대신 얇은 선만 그려 정보량을 줄인 장식 카드
const lines = (widths: string[]) => (
  <div className="space-y-2.5">
    {widths.map((w) => (
      <span key={w} className="block h-2 rounded-full bg-white/35" style={{ width: w }} />
    ))}
  </div>
)

const SHAPES: ShapeSpec[] = [
  {
    id: 'card',
    place: 'right-[-18%] top-[8%] w-[70%] sm:right-[-8%] sm:w-[48%] lg:right-[4%] lg:top-[14%] lg:w-[30%]',
    rotate: 8,
    depth: 22,
    float: 10,
    period: 8,
    // 명함
    content: (
      <div className="flex aspect-[1.6] flex-col justify-between rounded-[22px] bg-white/15 p-6 ring-1 ring-inset ring-white/30">
        <span className="h-9 w-9 rounded-full bg-white/40" />
        {lines(['55%', '35%'])}
      </div>
    ),
  },
  {
    id: 'folder',
    place: 'hidden lg:block lg:right-[-3%] lg:bottom-[6%] lg:w-[26%]',
    rotate: -6,
    depth: 34,
    float: 12,
    period: 9.5,
    // 폴더
    content: (
      <div className="relative pt-5">
        <span className="absolute left-0 top-0 h-7 w-[42%] rounded-t-[16px] bg-white/25" />
        <div className="aspect-[1.45] rounded-[22px] rounded-tl-none bg-white/20 ring-1 ring-inset ring-white/30" />
      </div>
    ),
  },
  {
    id: 'note',
    place: 'left-[-20%] bottom-[-6%] w-[60%] sm:w-[40%] lg:left-[-4%] lg:bottom-[-8%] lg:w-[22%]',
    rotate: -12,
    depth: 16,
    float: 8,
    period: 10,
    // 메모지
    content: (
      <div className="aspect-[0.85] rounded-[22px] bg-white/12 p-6 ring-1 ring-inset ring-white/25">
        {lines(['70%', '85%', '50%'])}
      </div>
    ),
  },
]

const SPRING = { type: 'spring', stiffness: 80, damping: 18 } as const

function FloatingShape({ spec, index, px, py }: { spec: ShapeSpec; index: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const x = useTransform(px, (v) => v * spec.depth)
  const y = useTransform(py, (v) => v * spec.depth)

  // 바깥: 마우스 시차 / 가운데: 등장(떠오르며 제자리) / 안쪽: 둥실 떠다님. 각자 다른 레이어라 값이 충돌하지 않음
  return (
    <motion.div className={`absolute ${spec.place}`} style={reduce ? undefined : { x, y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 80, rotate: spec.rotate + 10 }}
        animate={{ opacity: 1, y: 0, rotate: spec.rotate }}
        transition={{ ...SPRING, delay: 0.2 + index * 0.12 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -spec.float, 0] }}
          transition={{ duration: spec.period, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
        >
          {spec.content}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// 무대 위 마우스 위치를 -1~1로 정규화해 도형별 시차 이동에 사용 (motion value라 리렌더 없음)
export default function HeroCards({ stageRef }: { stageRef: RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 50, damping: 18 })
  const py = useSpring(rawY, { stiffness: 50, damping: 18 })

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
      {SHAPES.map((spec, i) => (
        <FloatingShape key={spec.id} spec={spec} index={i} px={px} py={py} />
      ))}
    </div>
  )
}
