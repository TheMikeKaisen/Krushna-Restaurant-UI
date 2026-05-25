import { SITE_CONFIG } from '@/lib/config'

export function MarqueeStrip() {
  const items = SITE_CONFIG.brand.marqueeItems
  const doubled = [...items, ...items]

  return (
    <div className="bg-linen border-y border-border py-[1.1rem] overflow-hidden">
      <div
        className="inline-flex items-center gap-12 whitespace-nowrap"
        style={{ animation: 'ticker 22s linear infinite' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="font-display italic text-[1.1rem] text-muted">
              {item}
            </span>
            <span className="text-terra text-[0.45rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
