'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function TestimonialsSection() {
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!cardsRef.current) return

    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, x: 30 },
      {
        opacity: 1, x: 0,
        stagger: 0.14, duration: 0.75, ease: 'power3.out',
        scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
      }
    )
  }, [])

  return (
    <section id="testimonials" className="bg-warm-white px-14 py-24">
      <div className="grid grid-cols-[1fr_2fr] gap-20 items-start">

        {/* Left */}
        <div>
          <SectionTag>Guest Voices</SectionTag>
          <h2
            className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                       leading-[1.08] tracking-[-0.02em] text-charcoal mt-2"
          >
            10,000+<br />
            happy <em className="italic text-terra">meals</em>
          </h2>
          <div className="w-12 h-[1.5px] bg-terra my-6" />
          <p className="text-[0.9rem] leading-[1.8] font-light text-muted">
            Real words from Pune families who return, celebrate, and call Krushna home.
          </p>
          <div className="font-display text-[4.5rem] font-normal text-terra leading-none mt-8">
            4.3
          </div>
          <div className="text-[0.68rem] tracking-[0.12em] uppercase text-muted mt-1">
            Avg across 10K+ reviews
          </div>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="flex flex-col gap-5">
          {SITE_CONFIG.testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-cream border border-border rounded-[1px] p-7
                         hover:border-terra-light hover:translate-x-1.5
                         transition-all duration-300 cursor-none"
            >
              {/* Stars */}
              <div className="text-gold text-[0.8rem] mb-3">
                {'★'.repeat(t.stars)}
              </div>

              {/* Quote */}
              <p className="font-display italic text-[1rem] font-normal
                            text-charcoal leading-[1.7] mb-5">
                <span className="text-terra text-[1.8rem] leading-none
                                 align-[-0.3em] mr-[0.1em]">
                  &ldquo;
                </span>
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-[34px] h-[34px] rounded-full bg-terra-pale
                             border-[1.5px] border-terra-light flex items-center
                             justify-center text-terra text-[0.72rem] font-semibold
                             flex-shrink-0"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-[0.8rem] font-medium text-ink">{t.name}</div>
                  <div className="text-[0.7rem] text-muted">{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}