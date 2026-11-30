import { useEffect, useState } from 'react'

// 화면 위쪽을 지나고 있는 섹션 id를 반환 (홈 메뉴의 현재 위치 표시용)
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  const key = ids.join(',')

  useEffect(() => {
    if (!enabled) {
      setActive('')
      return
    }
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [key, enabled])

  return active
}
