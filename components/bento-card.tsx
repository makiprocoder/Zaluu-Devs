import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BentoCardProps {
  children: ReactNode
  className?: string
  /** Adds a neon-green tinted hover glow instead of the default purple. */
  green?: boolean
  glare?: boolean
}

export function BentoCard({
  children,
  className,
  green = false,
  glare = false,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border border-border glass p-6 transition-all duration-500 ease-out',
        'hover:-translate-y-1 hover:scale-[1.015]',
        green
          ? 'hover:border-neon-green/50 hover:shadow-[0_0_40px_-8px_var(--neon-green)]'
          : 'hover:border-neon/50 hover:shadow-[0_0_40px_-8px_var(--neon)]',
        glare && 'glare',
        className,
      )}
    >
      {children}
    </div>
  )
}
