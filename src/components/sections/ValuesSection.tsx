'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'

export function ValuesSection() {
  const [current, setCurrent] = useState(0)
  const pinWrapRef  = useRef<HTMLDivElement>(null)
  const stickyRef   = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const slidesRef   = useRef<(HTMLDivElement | null)[]>([])
  const data        = SITE_CONFIG.values

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const pinWrap = pinWrapRef.current
    const sticky  = stickyRef.current
    if (!pinWrap || !sticky) return

    // Make sure all slide refs are populated before doing anything
    const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[]
    if (slides.length !== data.length) return

    const VH    = window.innerHeight
    const TOTAL = data.length

    // Set heights explicitly so sticky works and slides are visible
    pinWrap.style.height  = VH * TOTAL + 'px'
    sticky.style.height   = VH + 'px'
    sticky.style.position = 'sticky'
    sticky.style.top      = '0px'
    sticky.style.overflow = 'hidden'

    // Init slide visibility
    slides.forEach((s, i) => {
      gsap.set(s, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 40 })
    })

    let activeCurrent = 0

    const trigger = ScrollTrigger.create({
      trigger: pinWrap,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate(self) {
        // Progress bar
        if (progressRef.current) {
          progressRef.current.style.width = self.progress * 100 + '%'
        }

        const target = Math.min(TOTAL - 1, Math.floor(self.progress * TOTAL))

        if (target !== activeCurrent) {
          const outSlide = slides[activeCurrent]
          const inSlide  = slides[target]

          // Fade out current
          gsap.killTweensOf(outSlide)
          gsap.to(outSlide, {
            opacity: 0,
            y: target > activeCurrent ? -30 : 30,
            duration: 0.4,
            ease: 'power2.in',
          })

          activeCurrent = target
          setCurrent(target)

          // Fade in next
          gsap.killTweensOf(inSlide)
          gsap.fromTo(
            inSlide,
            { opacity: 0, y: target > 0 ? 40 : -40 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
          )
        }
      },
    })

    // Force ScrollTrigger to recalculate after heights are set
    ScrollTrigger.refresh()

    return () => {
      trigger.kill()
    }
  }, [data.length])

  return (
    <section id="values" className="bg-charcoal relative">
      {/* pinWrap — tall enough to create scroll distance */}
      <div ref={pinWrapRef} className="relative">

        {/* stickyRef — becomes sticky via JS, holds all slides */}
        <div ref={stickyRef}>

          {data.map((v, i) => (
            <div
              key={i}
              ref={(el) => { slidesRef.current[i] = el }}
              className="absolute inset-0 flex flex-col items-center justify-center
                         px-14 text-center"
            >
              {/* Ghost watermark number */}
              <span
                aria-hidden
                className="absolute font-display italic select-none pointer-events-none
                           leading-none text-white/[0.035]"
                style={{
                  fontSize:  'clamp(6rem, 16vw, 16rem)',
                  top:       '50%',
                  left:      '50%',
                  transform: 'translate(-50%, -50%)',
                  whiteSpace:'nowrap',
                }}
              >
                {v.num}
              </span>

              {/* Tag line */}
              <div className="flex items-center gap-3 mb-7 relative z-10">
                <span className="block w-8 h-px bg-terra-light flex-shrink-0" />
                <span className="text-[0.65rem] tracking-[0.28em] uppercase text-terra-light">
                  {v.tag}
                </span>
                <span className="block w-8 h-px bg-terra-light flex-shrink-0" />
              </div>

              {/* Heading */}
              <h2
                className="font-display font-normal leading-[1.05] tracking-[-0.02em]
                           text-cream mb-6 relative z-10"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)' }}
              >
                {v.titleLines.map((line, li) =>
                  line === v.titleEmWord ? (
                    <em key={li} className="block italic text-terra-light not-italic">
                      {line}
                    </em>
                  ) : (
                    <span key={li} className="block">{line}</span>
                  )
                )}
              </h2>

              {/* Body */}
              <p
                className="text-[1rem] leading-[1.85] font-light text-cream/50
                           max-w-[560px] relative z-10"
              >
                {v.body}
              </p>
            </div>
          ))}

          {/* Slide indicator dots */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {data.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-400"
                style={{
                  width:      i === current ? '20px' : '6px',
                  height:     '6px',
                  background: i === current
                    ? 'var(--terra-light)'
                    : 'rgba(250,246,239,0.2)',
                }}
              />
            ))}
          </div>

          {/* Scroll progress line at bottom */}
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10 z-20">
            <div
              ref={progressRef}
              className="h-full bg-terra"
              style={{ width: '0%', transition: 'none' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}