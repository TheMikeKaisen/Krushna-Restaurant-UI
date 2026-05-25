import { cn } from '@/lib/utils'

interface SectionTagProps {
  children: React.ReactNode
  light?: boolean
  className?: string
}

export function SectionTag({ children, light = false, className }: SectionTagProps) {
  return (
    <p
      className={cn(
        'section-tag mb-3',
        light && 'text-terra-light [&::before]:bg-terra-light',
        className
      )}
    >
      {children}
    </p>
  )
}
