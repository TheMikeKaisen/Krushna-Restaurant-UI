'use client'

import { useMagnet } from '@/hooks/useMagnet'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  as?: 'button' | 'a'
  href?: string
}

export function MagneticButton({
  children,
  className,
  strength = 0.28,
  onClick,
  type = 'button',
  as = 'button',
  href,
}: MagneticButtonProps) {
  const ref = useMagnet<HTMLButtonElement>(strength)

  if (as === 'a') {
    return (
      <a
        href={href}
        className={cn('mag-btn cursor-none', className)}
        // @ts-expect-error ref type mismatch for anchor — acceptable
        ref={ref}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={cn('mag-btn cursor-none', className)}
    >
      {children}
    </button>
  )
}
