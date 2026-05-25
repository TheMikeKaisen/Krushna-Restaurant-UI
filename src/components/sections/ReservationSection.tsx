'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '@/lib/config'
import { SectionTag } from '@/components/ui/SectionTag'

export function ReservationSection() {
  const [toast, setToast] = useState(false)
  const leftRef  = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#reservations', start: 'top 70%', once: true } }
    )
    gsap.fromTo(rightRef.current,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#reservations', start: 'top 70%', once: true } }
    )
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setToast(true)
    setTimeout(() => setToast(false), 4500)
    ;(e.target as HTMLFormElement).reset()
  }

  const { reservation } = SITE_CONFIG
  const inputCls = `w-full bg-warm-white border-[1.5px] border-border text-ink
                    px-4 py-[0.8rem] rounded-[2px] font-body text-[0.85rem]
                    outline-none transition-colors duration-300 cursor-none
                    focus:border-terra placeholder:text-muted/60`

  return (
    <>
      <section
        id="reservations"
        className="bg-linen border-y border-border px-14 py-24"
      >
        <div className="grid grid-cols-2 gap-20 items-start">

          {/* Left */}
          <div ref={leftRef} className="opacity-0">
            <SectionTag>{reservation.tag}</SectionTag>
            <h2
              className="font-display text-[clamp(2.2rem,4vw,4rem)] font-normal
                         leading-[1.08] tracking-[-0.02em] text-charcoal mt-2"
            >
              A table is<br />
              waiting <em className="italic text-terra">for you</em>
            </h2>
            <div className="w-12 h-[1.5px] bg-terra my-6" />
            <p className="text-[0.9rem] leading-[1.8] font-light text-muted mb-8">
              {reservation.info}
            </p>

            <div className="flex flex-col gap-4">
              {reservation.hours.map((h) => (
                <div key={h.key} className="flex gap-3 items-start">
                  <span className="text-terra mt-[2px]">{h.icon}</span>
                  <div>
                    <span className="block text-[0.62rem] tracking-[0.15em] uppercase text-muted">
                      {h.key}
                    </span>
                    <span className="text-[0.88rem] text-ink">{h.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div ref={rightRef} className="opacity-0">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">First Name</label>
                  <input className={inputCls} type="text" placeholder="Raj" required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Last Name</label>
                  <input className={inputCls} type="text" placeholder="Kulkarni" required />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Mobile Number</label>
                <input className={inputCls} type="tel" placeholder="+91 98765 43210" required />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Email Address</label>
                <input className={inputCls} type="email" placeholder="you@example.com" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Branch</label>
                  <select className={inputCls}>
                    {SITE_CONFIG.story.branches.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Guests</label>
                  <select className={inputCls}>
                    {reservation.guestOptions.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Date</label>
                  <input className={inputCls} type="date" required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Time Slot</label>
                  <select className={inputCls}>
                    {reservation.timeSlots.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.62rem] tracking-[0.15em] uppercase text-muted">Special Requests</label>
                <textarea
                  className={inputCls}
                  rows={2}
                  placeholder="Jain menu, anniversary setup, high chair..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-terra text-warm-white py-4 rounded-[2px]
                           text-[0.78rem] tracking-[0.12em] uppercase font-medium
                           hover:bg-ink transition-colors duration-300 cursor-none mt-1"
              >
                Confirm Reservation
              </button>

              <p className="text-[0.73rem] text-muted text-center">
                We&apos;ll confirm within 1 hour via WhatsApp or call
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 z-[999] bg-sage text-warm-white
                    px-6 py-4 rounded-[2px] text-[0.8rem] pointer-events-none
                    transition-all duration-500
                    ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        ✓ Reservation request received! We&apos;ll confirm shortly on WhatsApp.
      </div>
    </>
  )
}