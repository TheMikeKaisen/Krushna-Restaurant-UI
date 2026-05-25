'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'

export function Footer() {
  const colsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!colsRef.current) return
    gsap.fromTo(
      colsRef.current.children,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0,
        stagger: 0.12, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: colsRef.current, start: 'top 85%', once: true },
      }
    )
  }, [])

  return (
    <footer className="bg-charcoal text-linen/70 px-14 pt-16 pb-10">
      <div ref={colsRef} className="grid grid-cols-4 gap-12 pb-12 border-b border-white/[0.07]">

        {/* Brand column */}
        <div>
          <div className="font-display text-[1.5rem] font-normal text-warm-white mb-3">
            Krushna <span className="text-terra-light">Pure Veg</span>
          </div>
          <p className="text-[0.82rem] leading-relaxed font-light text-linen/45">
            {SITE_CONFIG.footer.about}
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(SITE_CONFIG.footer.columns).map(([title, links]) => (
          <div key={title}>
            <h4 className="text-[0.65rem] tracking-[0.2em] uppercase text-terra-light mb-5">
              {title}
            </h4>
            <ul className="flex flex-col gap-[0.6rem]">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[0.82rem] text-linen/50 hover:text-warm-white
                               transition-colors duration-200 font-light cursor-none"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-between items-center gap-4
                      text-[0.7rem] text-linen/25">
        <span>© 2025 Krushna Pure Veg. All rights reserved.</span>
        <span>Pure Vegetarian · Family Dining · Catering · Banquet</span>
      </div>
    </footer>
  )
}
