'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { SITE_CONFIG } from '@/lib/config'
import { useCounter } from '@/hooks/useCounter'
import { scrollTo } from '@/hooks/useLenis'

function StatItem({ num, suffix, label }: { num: number; suffix: string; label: string }) {
  const { ref, display } = useCounter(num, 1800, suffix)
  return (
    <div>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="font-display text-[2rem] font-normal text-terra leading-none"
      >
        {display}
      </div>
      <div className="text-[0.68rem] tracking-[0.1em] uppercase text-muted mt-1">
        {label}
      </div>
    </div>
  )
}

export function HeroSection() {
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const ctaRef     = useRef<HTMLDivElement>(null)
  const statsRef   = useRef<HTMLDivElement>(null)
  const imgRef     = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 0.2)
      .fromTo(titleRef.current,   { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, 0.4)
      .fromTo(subRef.current,     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.65)
      .fromTo(ctaRef.current,     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 0.85)
      .fromTo(statsRef.current,   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 1.05)

    // Hero image clip-path reveal
    gsap.fromTo(
      '.hero-img-main-wrap',
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.inOut', delay: 0.3 }
    )

    // Parallax on scroll
    const onScroll = () => {
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(1.04) translateY(${window.scrollY * 0.08}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const { hero } = SITE_CONFIG

  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-100px)] grid grid-cols-2 items-stretch overflow-hidden bg-cream"
    >
      {/* LEFT — Content */}
      <div className="flex flex-col justify-center px-14 py-20">

        <p
          ref={eyebrowRef}
          className="section-tag mb-7 opacity-0"
        >
          {hero.eyebrow}
        </p>

        <h1
          ref={titleRef}
          className="font-display text-[clamp(3.2rem,5.5vw,6rem)] font-normal
                     leading-[1.05] tracking-[-0.02em] text-charcoal mb-6 opacity-0"
        >
          {hero.titleLines.map((line, i) => (
            <span key={i} className="block">
              {i === hero.titleEmIndex
                ? <em className="italic text-terra not-italic">{line}</em>
                : line}
            </span>
          ))}
        </h1>

        <p
          ref={subRef}
          className="text-[0.95rem] leading-[1.8] font-light text-muted
                     max-w-[400px] mb-10 opacity-0"
        >
          {hero.subtitle}
        </p>

        <div ref={ctaRef} className="flex items-center gap-4 flex-wrap opacity-0">
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); scrollTo('#menu') }}
            className="px-9 py-[0.85rem] bg-terra text-warm-white rounded-[2px]
                       text-[0.78rem] tracking-[0.1em] uppercase font-medium
                       border-2 border-terra hover:bg-ink hover:border-ink
                       transition-all duration-300 cursor-none"
          >
            Explore Menu
          </a>

          <a
            href="#reservations"
            onClick={(e) => { e.preventDefault(); scrollTo('#reservations') }}
            className="px-9 py-[0.85rem] bg-transparent text-ink rounded-[2px]
                       text-[0.78rem] tracking-[0.1em] uppercase font-medium
                       border-[1.5px] border-border hover:bg-ink hover:text-warm-white
                       hover:border-ink transition-all duration-300 cursor-none"
          >
            Reserve a Table
          </a>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="flex gap-10 mt-14 pt-8 border-t border-border opacity-0"
        >
          {hero.stats.map((s) => (
            <StatItem key={s.label} num={s.num} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>

      {/* RIGHT — Images */}
      <div className="relative grid grid-rows-2 gap-[3px] bg-linen-dark overflow-hidden">

        {/* Main image */}
        <div className="hero-img-main-wrap relative overflow-hidden">
          <img
            ref={imgRef}
            src={hero.images.main}
            alt="Krushna Pure Veg signature dish"
            className="w-full h-full object-cover"
            style={{ transform: 'scale(1.04)', filter: 'saturate(0.9)' }}
          />
        </div>

        {/* Grid of 3 smaller images */}
        <div className="grid grid-cols-3 gap-[3px]">
          {hero.images.grid.map((src, i) => (
            <div key={i} className="relative overflow-hidden">
              <img
                src={src}
                alt={`Food ${i + 1}`}
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.85)' }}
              />
            </div>
          ))}
        </div>

        {/* Floating badge */}
        <div
          className="absolute bottom-8 -left-4 bg-warm-white border border-border
                     rounded-[2px] px-6 py-4 shadow-[0_4px_24px_rgba(28,24,18,0.08)]"
        >
          <div className="font-display text-[2rem] font-normal text-terra leading-none">
            {hero.badge.num}
          </div>
          <div className="text-[0.7rem] tracking-[0.12em] uppercase text-muted mt-1">
            {hero.badge.label}
          </div>
        </div>
      </div>
    </section>
  )
}
