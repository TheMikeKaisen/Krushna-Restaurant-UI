'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let lenisInstance: Lenis | null = null

export function useLenis() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
    })

    lenisInstance.on('scroll', ScrollTrigger.update)

    const ticker = gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(ticker)
      lenisInstance?.destroy()
      lenisInstance = null
    }
  }, [])
}

export function scrollTo(target: string | number) {
  lenisInstance?.scrollTo(target as string, { offset: -68, duration: 1.1 })
}
