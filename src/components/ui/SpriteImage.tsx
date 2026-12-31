import type { CSSProperties } from 'react'

export type SpriteQuadrant = 'tl' | 'tr' | 'bl' | 'br' | 'full'

const QUADRANT_TRANSFORM: Record<Exclude<SpriteQuadrant, 'full'>, string> = {
  tl: 'translate(-25%, -25%)',
  tr: 'translate(-75%, -25%)',
  bl: 'translate(-25%, -75%)',
  br: 'translate(-75%, -75%)',
}

interface SpriteImageProps {
  src: string
  quadrant: SpriteQuadrant
  label: string
  className?: string
}

export function SpriteImage({ src, quadrant, label, className = '' }: SpriteImageProps) {
  if (quadrant === 'full') {
    return (
      <img
        src={src}
        alt={label}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
        decoding="async"
      />
    )
  }

  const style: CSSProperties = {
    backgroundImage: `url(${src})`,
    transform: QUADRANT_TRANSFORM[quadrant],
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`atlas-sprite ${className}`}
      style={style}
    />
  )
}
