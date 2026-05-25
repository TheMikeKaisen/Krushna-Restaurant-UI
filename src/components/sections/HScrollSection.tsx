'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function HScrollSection() {
  const pinRef   = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const fillRef  = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const wrapRef  = useRef<HTMLDivElement>(null)

  const data = SITE_CONFIG.hscroll

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const pin   = pinRef.current
    const inner = innerRef.current
    if (!pin || !inner) return

    const getTotalWidth = () => inner.scrollWidth - window.innerWidth

    const hTween = gsap.to(inner, {
      x: () => -getTotalWidth(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => '+=' + getTotalWidth(),
        pin: true,
        anticipatePin: 1,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          if (fillRef.current) {
            fillRef.current.style.width = self.progress * 100 + '%'
          }
          if (labelRef.current) {
            const slide = Math.min(
              data.length,
              Math.floor(self.progress * (data.length + 1)) + 1
            )
            labelRef.current.textContent = `0${slide} / 0${data.length}`
          }
        },
        onEnter()     { wrapRef.current?.classList.add('opacity-100') },
        onLeave()     { wrapRef.current?.classList.remove('opacity-100') },
        onEnterBack() { wrapRef.current?.classList.add('opacity-100') },
        onLeaveBack() { wrapRef.current?.classList.remove('opacity-100') },
      }
    })

    // Parallax inside each panel image
    document.querySelectorAll('.hscroll-img').forEach((img) => {
      gsap.fromTo(
        img,
        { y: '-8%' },
        {
          y: '8%', ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.hscroll-panel'),
            containerAnimation: hTween,
            start: 'left right',
            end:   'right left',
            scrub: true,
          },
        }
      )
    })

    // Content reveal per panel
    document.querySelectorAll('.hscroll-content').forEach((content) => {
      gsap.fromTo(
        content.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          stagger: 0.1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: {
            trigger: content.closest('.hscroll-panel'),
            containerAnimation: hTween,
            start: 'left 80%',
            once: true,
          },
        }
      )
    })

    return () => {
      hTween.scrollTrigger?.kill()
      hTween.kill()
    }
  }, [data.length])

  return (
    <>
      <section id="hscroll-section" className="overflow-hidden bg-cream">
        <div ref={pinRef} className="hscroll-pin">
          <div
            ref={innerRef}
            className="flex items-stretch will-change-transform"
            style={{ transform: 'translateX(0)' }}
          >
            {/* Intro panel */}
            <div
              className="flex-none w-[50vw] h-[85vh] flex flex-col justify-center
                         px-14 bg-charcoal border-r border-white/[0.06] relative overflow-hidden"
            >
              <div
                className="absolute font-display italic text-white/[0.04] select-none
                           leading-none bottom-[-1rem] left-8 pointer-events-none"
                style={{ fontSize: 'clamp(8rem,16vw,18rem)' }}
              >
                04
              </div>
              <SectionTag light className="relative">Signature Dishes</SectionTag>
              <h2
                className="font-display text-[clamp(2.5rem,4vw,4.5rem)] font-normal
                           text-cream leading-[1.05] tracking-[-0.02em] mt-4 relative"
              >
                Dishes that<br />
                define <em className="italic text-terra-light">Krushna</em>
              </h2>
              <p className="text-[0.9rem] leading-[1.8] font-light text-cream/50
                            mt-6 max-w-[340px] relative">
                Scroll to explore the plates our guests come back for, time after time.
              </p>

              {/* Arrow hint */}
              <div className="absolute bottom-10 right-12 flex items-center gap-3
                              text-[0.65rem] tracking-[0.15em] uppercase text-cream/30">
                Scroll to explore
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="block w-[6px] h-[6px] border-r border-b
                                 border-terra-light/50 rotate-[-45deg]"
                      style={{ animation: `arrowPulse 1.5s ease-in-out ${i * 0.2}s infinite` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Dish panels */}
            {data.map((item, i) => (
              <div
                key={i}
                className="hscroll-panel flex-none w-screen h-[85vh] grid grid-cols-2
                           items-center px-14 gap-16 border-r border-border bg-cream"
              >
                {/* Image */}
                <div className="relative h-[70vh] overflow-hidden rounded-[1px]">
                  <img
                    src={item.image}
                    alt={item.titleLines.join(' ')}
                    className="hscroll-img w-full h-[110%] object-cover block"
                    style={{ filter: 'saturate(0.88)' }}
                    loading="lazy"
                  />
                  <div
                    className="absolute top-6 right-6 font-display italic text-[4rem]
                               font-normal leading-none text-cream/10 select-none"
                  >
                    0{i + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="hscroll-content flex flex-col gap-5">
                  <div className="section-tag">{item.tag}</div>
                  <h3
                    className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-normal
                               leading-[1.1] text-charcoal tracking-[-0.02em]"
                  >
                    {item.titleLines.map((line, li) => (
                      <span key={li} className="block">
                        {li === item.titleLines.length - 1
                          ? <em className="italic text-terra">{line}</em>
                          : line}
                      </span>
                    ))}
                  </h3>
                  <p className="text-[0.9rem] leading-[1.85] font-light text-muted max-w-[380px]">
                    {item.desc}
                  </p>
                  <div className="font-display text-[1.4rem] text-terra font-normal">
                    {item.price}
                  </div>
                  <span className="inline-flex items-center gap-2 self-start
                                   bg-terra-pale text-terra text-[0.68rem] tracking-[0.1em]
                                   uppercase font-medium px-4 py-[0.35rem] rounded-full">
                    ✦ {item.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating progress indicator */}
      <div
        ref={wrapRef}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
                   flex items-center gap-4 opacity-0 transition-opacity duration-300
                   pointer-events-none"
      >
        <div className="w-[120px] h-px bg-border relative overflow-hidden">
          <div
            ref={fillRef}
            className="absolute inset-y-0 left-0 bg-terra"
            style={{ width: '0%', transition: 'width 0.1s linear' }}
          />
        </div>
        <div
          ref={labelRef}
          className="text-[0.62rem] tracking-[0.18em] uppercase text-muted"
        >
          01 / 04
        </div>
      </div>

      <style jsx global>{`
        @keyframes arrowPulse {
          0%, 100% { opacity: 0.2; }
          50%       { opacity: 0.9; }
        }
      `}</style>
    </>
  )
}