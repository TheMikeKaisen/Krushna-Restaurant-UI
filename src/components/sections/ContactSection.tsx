'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function ContactSection() {
  const leftRef  = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#contact', start: 'top 75%', once: true } }
    )
    gsap.fromTo(rightRef.current,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#contact', start: 'top 75%', once: true } }
    )
  }, [])

  const { contact } = SITE_CONFIG

  return (
    <section id="contact" className="bg-cream px-14 py-24">
      <div className="grid grid-cols-2 gap-20 items-start">

        {/* Left */}
        <div ref={leftRef} className="opacity-0">
          <SectionTag>Find Us</SectionTag>
          <h2
            className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                       leading-[1.08] tracking-[-0.02em] text-charcoal mt-2"
          >
            7 locations<br />
            across <em className="italic text-terra">Pune</em>
          </h2>
          <div className="w-12 h-[1.5px] bg-terra my-6" />

          {/* Contact rows */}
          <div className="flex flex-col gap-7 mb-8">
            {contact.rows.map((r) => (
              <div key={r.key} className="flex gap-5 items-start">
                <div
                  className="w-[38px] h-[38px] rounded-full border-[1.5px] border-border
                             flex items-center justify-center text-terra flex-shrink-0"
                >
                  {r.icon}
                </div>
                <div>
                  <span className="block text-[0.62rem] tracking-[0.15em] uppercase text-muted mb-1">
                    {r.key}
                  </span>
                  <span className="text-[0.9rem] text-ink leading-[1.6]">{r.val}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Branches list */}
          <div className="flex flex-col">
            {contact.branches.map((b, i) => (
              <div
                key={b.name}
                className={`flex justify-between items-center py-3
                            ${i < contact.branches.length - 1 ? 'border-b border-border' : ''}`}
              >
                <span className="text-[0.85rem] text-ink">{b.name}</span>
                <span className="text-[0.72rem] text-muted">{b.area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Map placeholder */}
        <div
          ref={rightRef}
          className="opacity-0 h-[380px] bg-linen border border-border rounded-[1px]
                     flex flex-col items-center justify-center gap-3 relative overflow-hidden"
        >
          {/* Grid lines */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px),
                                linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />
          <div className="relative text-[2rem] text-terra">⊕</div>
          <div className="relative font-display italic text-[1.05rem] text-ink">
            Krushna Pure Veg
          </div>
          <div className="relative text-[0.78rem] text-muted text-center leading-[1.7]">
            Wanwadi · Hadapsar · Kharadi<br />
            Undri · Vishrantwadi · Wakad · Navale Bridge
          </div>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative bg-terra text-warm-white px-6 py-[0.55rem]
                       rounded-[2px] text-[0.7rem] tracking-[0.1em] uppercase
                       font-medium hover:bg-ink transition-colors duration-300
                       cursor-none mt-1"
          >
            Open in Maps
          </a>
        </div>
      </div>
    </section>
  )
}