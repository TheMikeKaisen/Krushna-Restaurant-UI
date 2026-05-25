import { SITE_CONFIG } from '@/lib/config'

export function Ticker() {
  const items = SITE_CONFIG.brand.ticker
  // Double for seamless loop
  const doubled = [...items, ...items]

  return (
    <div className="bg-terra text-warm-white overflow-hidden whitespace-nowrap relative z-[200]">
      <div
        className="inline-flex items-center gap-0 py-[0.55rem]"
        style={{ animation: 'ticker 28s linear infinite' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-[0.68rem] tracking-[0.15em] uppercase px-4 flex items-center gap-4"
          >
            {item}
            <span className="text-[0.4rem] opacity-50">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
