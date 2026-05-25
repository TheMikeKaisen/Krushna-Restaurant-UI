'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function IngredientsSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const track = trackRef.current
    if (!track) return

    const CARD_W  = 280 + 24 // width + gap
    const TOTAL   = SITE_CONFIG.ingredients.length
    const loopW   = TOTAL * CARD_W

    tweenRef.current = gsap.to(track, {
      x: -loopW,
      duration: 28,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % loopW),
      },
    })

    // Pause on hover
    track.addEventListener('mouseenter', () => tweenRef.current?.pause())
    track.addEventListener('mouseleave', () => tweenRef.current?.resume())

    // Section reveal
    gsap.fromTo(
      '#ingredients .gsap-reveal',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '#ingredients', start: 'top 80%', once: true },
      }
    )

    return () => { tweenRef.current?.kill() }
  }, [])

  const { ingredients } = SITE_CONFIG
  const doubled = [...ingredients, ...ingredients]

  return (
    <section id="ingredients" className="bg-linen py-24 overflow-hidden">
      <div className="px-14 mb-12">
        <SectionTag className="gsap-reveal">From Source to Plate</SectionTag>
        <h2
          className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                     leading-[1.08] tracking-[-0.02em] text-charcoal gsap-reveal"
        >
          Ingredients we <em className="italic text-terra">swear by</em>
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {doubled.map((item, i) => (
            <div
              key={i}
              className="flex-none w-[280px] bg-warm-white border border-border
                         rounded-[1px] overflow-hidden cursor-none
                         transition-all duration-400 hover:-translate-y-1.5
                         hover:shadow-[0_12px_40px_rgba(28,24,18,0.08)]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[180px] object-cover block"
                style={{ filter: 'saturate(0.88)' }}
                loading="lazy"
              />
              <div className="p-6">
                <div className="text-[0.7rem] tracking-[0.12em] uppercase text-terra mb-1">
                  {item.origin}
                </div>
                <div className="font-display text-[1.15rem] font-normal text-charcoal mb-2">
                  {item.name}
                </div>
                <div className="text-[0.8rem] leading-[1.7] text-muted font-light">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}