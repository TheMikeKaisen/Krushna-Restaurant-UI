'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function StorySection() {
  const mainImgRef   = useRef<HTMLImageElement>(null)
  const accentImgRef = useRef<HTMLImageElement>(null)
  const leftRef      = useRef<HTMLDivElement>(null)
  const rightRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Parallax on images
    gsap.to(mainImgRef.current, {
      y: -50, ease: 'none',
      scrollTrigger: {
        trigger: '#story',
        start: 'top bottom', end: 'bottom top',
        scrub: 1.5,
      },
    })
    gsap.to(accentImgRef.current, {
      y: 35, ease: 'none',
      scrollTrigger: {
        trigger: '#story',
        start: 'top bottom', end: 'bottom top',
        scrub: 2,
      },
    })

    // Left column reveal
    gsap.fromTo(
      leftRef.current,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#story', start: 'top 75%', once: true },
      }
    )

    // Right column stagger
    if (rightRef.current) {
      gsap.fromTo(
        rightRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          stagger: 0.15, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: '#story', start: 'top 72%', once: true },
        }
      )
    }
  }, [])

  const { story } = SITE_CONFIG

  return (
    <section
      id="story"
      className="bg-warm-white px-14 py-24 grid grid-cols-2 gap-20 items-center"
    >
      {/* Images */}
      <div ref={leftRef} className="relative h-[560px] opacity-0">
        <img
          ref={mainImgRef}
          src={story.mainImage}
          alt="Restaurant ambience"
          className="w-4/5 h-[90%] object-cover rounded-[1px] block"
          style={{ filter: 'saturate(0.88)' }}
        />
        <img
          ref={accentImgRef}
          src={story.accentImage}
          alt="Food"
          className="absolute bottom-0 right-0 w-[48%] h-[48%] object-cover
                     rounded-[1px] border-[5px] border-warm-white"
          style={{ filter: 'saturate(0.88)' }}
        />
        {/* Floating tag */}
        <div
          className="absolute top-10 right-[8%] bg-terra text-warm-white
                     px-5 py-3 rounded-[1px] font-display italic text-[1rem]"
        >
          {story.established}
        </div>
      </div>

      {/* Content */}
      <div ref={rightRef}>
        <SectionTag>{story.tag}</SectionTag>

        <h2
          className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                     leading-[1.08] tracking-[-0.02em] text-charcoal mb-6"
        >
          {story.title.replace(story.titleEm, '').trim()}{' '}
          <em className="italic text-terra">{story.titleEm}</em>
        </h2>

        <div className="w-12 h-[1.5px] bg-terra mb-6" />

        {story.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[0.92rem] leading-[1.9] font-light text-muted mb-5"
          >
            {p}
          </p>
        ))}

        {/* Branch pills */}
        <div className="flex flex-wrap gap-2 mt-6">
          {story.branches.map((b) => (
            <span
              key={b}
              className="bg-linen border border-border text-ink text-[0.72rem]
                         tracking-[0.06em] px-4 py-1.5 rounded-full"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}