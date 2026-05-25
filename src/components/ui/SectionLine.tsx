'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function SectionLine() {
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!fillRef.current) return

    gsap.fromTo(
      fillRef.current,
      { width: '0%' },
      {
        width: '100%',
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: fillRef.current,
          start: 'top 90%',
          once: true,
        },
      }
    )
  }, [])

  return (
    <div className="h-px bg-border overflow-hidden">
      <div ref={fillRef} className="h-full bg-terra" style={{ width: '0%' }} />
    </div>
  )
}
