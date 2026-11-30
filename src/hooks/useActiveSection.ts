import { useCallback, useEffect, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

// 화면 위에서 40% 지점을 기준선으로, 그 위로 지나간 마지막 섹션을 현재 위치로 판단
const ACTIVE_LINE = 0.4

// 홈 메뉴의 현재 위치 표시용. 빠르게 스크롤하거나 점프해도 위치에서 바로 계산하므로 어긋나지 않음
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  const key = ids.join(',')

  const update = useCallback(() => {
    if (!enabled) {
      setActive('')
      return
    }
    const line = window.innerHeight * ACTIVE_LINE
    let current = ''
    for (const id of key.split(',')) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= line) current = id
    }
    setActive(current)
  }, [key, enabled])

  useEffect(() => {
    update()
  }, [update])

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', update)

  return active
}
