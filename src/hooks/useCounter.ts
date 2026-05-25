'use client'

import { useEffect, useRef, useState } from 'react'

export function useCounter(target: number, duration = 1800, suffix = '') {
  const [display, setDisplay] = useState('0' + suffix)
  const ref = useRef<HTMLElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const isDecimal = !Number.isInteger(target)
          const start = performance.now()

          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = eased * target
            setDisplay(
              (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix
            )
            if (progress < 1) requestAnimationFrame(tick)
          }

          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, suffix])

  return { ref, display }
}
