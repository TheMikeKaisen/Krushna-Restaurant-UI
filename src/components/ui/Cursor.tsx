'use client'

import { useEffect, useRef } from 'react'

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const pos     = useRef({ cx: 0, cy: 0, mx: 0, my: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
    }
    window.addEventListener('mousemove', onMove)

    let raf: number
    const loop = () => {
      const { cx, cy, mx, my } = pos.current
      pos.current.cx += (mx - cx) * 0.15
      pos.current.cy += (my - cy) * 0.15

      if (ringRef.current) {
        ringRef.current.style.left = pos.current.cx + 'px'
        ringRef.current.style.top  = pos.current.cy + 'px'
      }
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px'
        dotRef.current.style.top  = my + 'px'
      }
      raf = requestAnimationFrame(loop)
    }
    loop()

    // Scale ring on hover targets
    const onEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.width  = '52px'
        ringRef.current.style.height = '52px'
        ringRef.current.style.borderColor = 'var(--terra)'
        ringRef.current.style.opacity = '0.7'
      }
    }
    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width  = '32px'
        ringRef.current.style.height = '32px'
        ringRef.current.style.borderColor = 'rgba(184,92,56,0.45)'
        ringRef.current.style.opacity = '1'
      }
    }

    const targets = document.querySelectorAll('a, button, [data-cursor-hover]')
    targets.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      targets.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      {/* Lagging ring */}
      <div
        ref={ringRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2
                   rounded-full border border-[rgba(184,92,56,0.45)]
                   hidden md:block"
        style={{
          width: '32px', height: '32px',
          transition: 'width 0.35s ease, height 0.35s ease, border-color 0.3s, opacity 0.3s',
          top: 0, left: 0,
        }}
      />
      {/* Sharp dot */}
      <div
        ref={dotRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2
                   w-[6px] h-[6px] rounded-full bg-terra hidden md:block"
        style={{ top: 0, left: 0 }}
      />
    </>
  )
}
