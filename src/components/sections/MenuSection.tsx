'use client'

import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'
import { cn } from '@/lib/utils'

export function MenuSection() {
  const { menu } = SITE_CONFIG
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? menu.items
    : menu.items.filter((i) => i.cat === active.toLowerCase().replace(' ', '-'))

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    gsap.fromTo(
      '.menu-card',
      { opacity: 0, y: 32, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1,
        stagger: 0.08, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '#menu', start: 'top 80%', once: true },
      }
    )
  }, [])

  // Re-animate on filter change
  useEffect(() => {
    gsap.fromTo(
      '.menu-card',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.07, duration: 0.5, ease: 'power2.out' }
    )
  }, [active])

  return (
    <section id="menu" className="bg-cream px-14 py-24">
      {/* Header */}
      <div className="flex justify-between items-end mb-10 flex-wrap gap-6">
        <div>
          <SectionTag>Curated with Care</SectionTag>
          <h2
            className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                       leading-[1.08] tracking-[-0.02em] text-charcoal"
          >
            The <em className="italic text-terra">Menu</em>
          </h2>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {menu.filters.map((f) => {
            const val = f === 'All' ? 'all' : f.toLowerCase().replace(' ', '-')
            return (
              <button
                key={f}
                onClick={() => setActive(val)}
                className={cn(
                  'px-5 py-[0.45rem] rounded-full border text-[0.72rem] tracking-[0.06em]',
                  'transition-all duration-250 cursor-none',
                  active === val
                    ? 'bg-terra border-terra text-warm-white'
                    : 'bg-transparent border-border text-muted hover:border-terra hover:text-terra'
                )}
              >
                {f}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <div
        className="grid gap-[2px] bg-border border border-border"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
      >
        {filtered.map((item) => (
          <div
            key={item.name}
            className="menu-card bg-warm-white hover:bg-linen transition-colors
                       duration-350 overflow-hidden group cursor-none"
          >
            {/* Image */}
            <div className="overflow-hidden h-[200px]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform
                           duration-500 group-hover:scale-105"
                style={{ filter: 'saturate(0.88)' }}
                loading="lazy"
              />
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="text-[0.58rem] tracking-[0.2em] uppercase text-terra mb-1">
                {item.cat}
              </div>
              <div className="font-display text-[1.25rem] font-normal text-charcoal mb-2 leading-[1.2]">
                {item.name}
              </div>
              <div className="text-[0.8rem] text-muted leading-[1.7] mb-4 font-light">
                {item.desc}
              </div>
              <div className="flex justify-between items-center">
                <span className="font-display text-[1.1rem] text-terra font-normal">
                  {item.price}
                </span>
                <span
                  className={cn(
                    'text-[0.6rem] tracking-[0.1em] uppercase px-3 py-1 rounded-full font-medium',
                    item.type === 'jain'
                      ? 'bg-[#E8F4E8] text-[#4A7C50]'
                      : 'bg-sage-light text-sage'
                  )}
                >
                  {item.badge}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}