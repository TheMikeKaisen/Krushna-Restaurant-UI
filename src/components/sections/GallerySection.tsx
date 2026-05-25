'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function GallerySection() {
  const stripRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Stagger reveal
    gsap.fromTo(
      '.gallery-item',
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        stagger: 0.1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '#gallery', start: 'top 85%', once: true },
      }
    )

    // Drag scroll
    const strip = stripRef.current
    if (!strip) return
    let isDown = false, startX = 0, scrollLeft = 0

    const onDown  = (e: MouseEvent) => { isDown = true; startX = e.pageX - strip.offsetLeft; scrollLeft = strip.scrollLeft }
    const onLeave = () => { isDown = false }
    const onUp    = () => { isDown = false }
    const onMove  = (e: MouseEvent) => {
      if (!isDown) return
      e.preventDefault()
      strip.scrollLeft = scrollLeft - (e.pageX - strip.offsetLeft - startX)
    }

    strip.addEventListener('mousedown',  onDown)
    strip.addEventListener('mouseleave', onLeave)
    strip.addEventListener('mouseup',    onUp)
    strip.addEventListener('mousemove',  onMove)

    return () => {
      strip.removeEventListener('mousedown',  onDown)
      strip.removeEventListener('mouseleave', onLeave)
      strip.removeEventListener('mouseup',    onUp)
      strip.removeEventListener('mousemove',  onMove)
    }
  }, [])

  return (
    <section id="gallery" className="bg-linen py-24 overflow-hidden">
      <div className="px-14 mb-10">
        <SectionTag>The Ambience</SectionTag>
        <h2
          className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                     leading-[1.08] tracking-[-0.02em] text-charcoal"
        >
          A space for <em className="italic text-terra">family</em>
          <br />& celebration
        </h2>
      </div>

      {/* Draggable strip */}
      <div
        ref={stripRef}
        className="flex gap-1 px-14 overflow-x-auto cursor-grab active:cursor-grabbing"
        style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
      >
        {SITE_CONFIG.gallery.map((item, i) => (
          <div
            key={i}
            className="gallery-item flex-none rounded-[1px] overflow-hidden
                       relative group cursor-none scroll-snap-align-start"
            style={{
              width:  i % 2 === 0 ? '340px' : '240px',
              height: i % 2 === 0 ? '440px' : '340px',
              alignSelf: i % 2 !== 0 ? 'center' : undefined,
            }}
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-full h-full object-cover transition-transform
                         duration-600 group-hover:scale-105"
              style={{ filter: 'saturate(0.85)' }}
              loading="lazy"
            />
            {/* Label overlay */}
            <div
              className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-8
                         bg-gradient-to-t from-charcoal/65 to-transparent
                         font-display italic text-[1rem] text-warm-white
                         translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}