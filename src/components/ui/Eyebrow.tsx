import type { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
}

export function Eyebrow({ children, className = 'text-terracotta' }: EyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-[13px] font-sans text-[12px] font-bold uppercase tracking-[2.1px] before:h-px before:w-8 before:shrink-0 before:bg-current before:content-[''] ${className}`}
    >
      {children}
    </div>
  )
}
