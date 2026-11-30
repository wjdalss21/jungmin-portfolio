import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

interface TocItem {
  id: string
  title: string
}

// 화면 위에서 30% 지점을 기준선으로, 그 위로 지나간 마지막 제목을 현재 섹션으로 판단
const ACTIVE_LINE = 0.3

// 상세 페이지 왼쪽에 따라다니는 목차. 같은 본문 안의 h2[data-toc]를 읽어 만들고, 보고 있는 섹션을 표시
export default function DetailToc({ label, slug }: { label: string; slug: string }) {
  const ref = useRef<HTMLElement>(null)
  const headsRef = useRef<HTMLHeadingElement[]>([])
  const [items, setItems] = useState<TocItem[]>([])
  const [active, setActive] = useState('')

  const updateActive = useCallback(() => {
    const heads = headsRef.current
    // 페이지 끝에 닿으면 마지막 섹션 제목이 기준선까지 올라오지 못하므로 마지막 섹션으로 처리
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
    if (atBottom && heads.length) {
      setActive(heads[heads.length - 1].id)
      return
    }
    const line = window.innerHeight * ACTIVE_LINE
    const passed = heads.filter((h) => h.getBoundingClientRect().top <= line)
    setActive((passed[passed.length - 1] ?? heads[0])?.id ?? '')
  }, [])

  useEffect(() => {
    const root = ref.current?.closest('[data-toc-root]')
    const heads = [...(root?.querySelectorAll<HTMLHeadingElement>('h2[data-toc]') ?? [])]
    heads.forEach((h, i) => {
      h.id = `section-${i + 1}`
    })
    headsRef.current = heads
    setItems(heads.map((h) => ({ id: h.id, title: h.textContent?.trim() ?? '' })))
    updateActive()
  }, [label, slug, updateActive])

  // Motion의 스크롤 값은 프레임 단위로 묶여 전달되므로 별도 scroll 리스너 없이 갱신
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', updateActive)

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }

  return (
    <nav ref={ref} aria-label={label} className="sticky top-24">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <ol className="mt-3 border-l border-line/15">
        {items.map((item) => {
          const current = item.id === active
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => jump(item.id)}
                aria-current={current ? 'true' : undefined}
                className={`-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-sm transition-colors ${
                  current ? 'border-accent font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {item.title}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
