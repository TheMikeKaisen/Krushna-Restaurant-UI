'use client'

import { useEffect, useRef, useState } from 'react'
import { SITE_CONFIG } from '@/lib/config'
import { scrollTo }    from '@/hooks/useLenis'
import { cn }          from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Our Story',  href: '#story'        },
  { label: 'Menu',       href: '#menu'          },
  { label: 'Gallery',    href: '#gallery'       },
  { label: 'Reviews',    href: '#testimonials'  },
  { label: 'Branches',   href: '#contact'       },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <nav
      ref={navRef}
      className={cn(
        'sticky top-0 z-[100] flex items-center justify-between px-14',
        'bg-cream/96 backdrop-blur-md border-b transition-all duration-300',
        scrolled
          ? 'h-14 border-border'
          : 'h-[68px] border-transparent'
      )}
    >
      {/* Logo */}
      <a
        href="#hero"
        onClick={(e) => handleNav(e, '#hero')}
        className="font-display text-[1.3rem] font-medium text-charcoal
                   tracking-[0.02em] whitespace-nowrap cursor-none"
      >
        Krushna{' '}
        <span className="text-terra">{SITE_CONFIG.brand.nameHighlight}</span>
      </a>

      {/* Links */}
      <ul className="hidden md:flex items-center list-none">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              onClick={(e) => handleNav(e, href)}
              className="block px-[1.1rem] text-muted hover:text-ink
                         text-[0.78rem] tracking-[0.06em] font-body
                         transition-colors duration-200 cursor-none
                         relative group"
            >
              {label}
              <span
                className="absolute bottom-0 left-[1.1rem] right-[1.1rem]
                           h-px bg-terra scale-x-0 group-hover:scale-x-100
                           transition-transform duration-300 origin-left"
              />
            </a>
          </li>
        ))}

        {/* CTA — separated so it cannot overlap */}
        <li className="ml-4">
          <a
            href="#reservations"
            onClick={(e) => handleNav(e, '#reservations')}
            className="block px-5 py-[0.55rem] bg-terra text-warm-white
                       text-[0.75rem] tracking-[0.1em] uppercase font-medium
                       rounded-[2px] hover:bg-ink transition-colors duration-300
                       cursor-none whitespace-nowrap"
          >
            Book a Table
          </a>
        </li>
      </ul>
    </nav>
  )
}
