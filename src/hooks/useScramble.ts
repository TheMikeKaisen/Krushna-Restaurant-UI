'use client'

import { useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·—'

export function useScramble(text: string, trigger: boolean) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!trigger || !ref.current) return
    const el = ref.current
    const original = text
    let iteration = 0
    const total = original.length * 2.5

    const id = setInterval(() => {
      el.textContent = original
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < iteration / 2.5) return original[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      if (iteration >= total) {
        clearInterval(id)
        el.textContent = original
      }
      iteration++
    }, 28)

    return () => clearInterval(id)
  }, [trigger, text])

  return ref
}
