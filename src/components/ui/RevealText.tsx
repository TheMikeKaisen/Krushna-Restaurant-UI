'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

interface RevealTextProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  delay?: number
  once?: boolean
}

export function RevealText({
  children,
  as: Tag = 'h2',
  className,
  delay = 0,
  once = true,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const el = ref.current
    if (!el) return

    // Split into word spans
    const words = children.split(' ')
    el.innerHTML = words
      .map(
        (w) =>
          `<span style="display:inline-block;overflow:hidden;vertical-align:bottom">` +
          `<span style="display:inline-block">${w}</span></span>`
      )
      .join(' ')

    const innerSpans = el.querySelectorAll('span > span')

    gsap.fromTo(
      innerSpans,
      { y: '110%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.055,
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once,
        },
      }
    )
  }, [children, delay, once])

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={cn('font-display', className)}>
      {children}
    </Tag>
  )
}
