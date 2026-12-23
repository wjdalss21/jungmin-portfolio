import type { PlanningItem } from '@/types'

// 기획 근거를 소제목 + 설명 + 표로 보여준다. 표는 모바일에서 행마다 세로로 쌓임
export default function WorkPlanning({ items, plannedLabel }: { items: PlanningItem[]; plannedLabel: string }) {
  return (
    <div className="space-y-12">
      {items.map((item) => (
        <section key={item.title} className="break-inside-avoid">
          <h3 className="flex flex-wrap items-center gap-2.5 text-lg font-bold leading-snug text-ink">
            {item.title}
            {item.planned && (
              <span className="rounded-full border border-dashed border-line/40 px-2.5 py-0.5 text-xs font-semibold text-muted">
                {plannedLabel}
              </span>
            )}
          </h3>
          {item.body && <p className="mt-3 max-w-[68ch] leading-relaxed">{item.body}</p>}
          {item.table && (
            <table className="mt-5 block w-full text-left text-sm leading-relaxed sm:table">
              <thead className="sr-only sm:not-sr-only sm:table-header-group">
                <tr className="border-b border-line/25 text-muted">
                  {item.table.head.map((h) => (
                    <th key={h} scope="col" className="py-2.5 pr-6 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block sm:table-row-group">
                {item.table.rows.map((row) => (
                  <tr key={row[0]} className="block border-b border-line/10 py-3 sm:table-row">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="block font-semibold text-ink sm:table-cell sm:w-[26%] sm:py-3 sm:pr-6 sm:align-top">
                          {cell}
                        </th>
                      ) : (
                        <td key={i} className="mt-1 block sm:mt-0 sm:table-cell sm:py-3 sm:pr-6 sm:align-top">
                          <span className="mr-2 text-muted sm:hidden">{item.table?.head[i]}</span>
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}
    </div>
  )
}
