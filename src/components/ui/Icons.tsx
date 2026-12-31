import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const SUN_RAYS = Array.from({ length: 21 }, (_, idx) => ({
  angle: -90 + idx * 9,
  height: idx % 2 === 0 ? -26 : -21,
}))

export function BrandMark({ size = 53, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-30 -30 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      aria-hidden="true"
      className={className}
      {...props}
    >
      {SUN_RAYS.map((ray) => (
        <path key={ray.angle} d={`M0 -15V${ray.height}`} transform={`rotate(${ray.angle})`} />
      ))}
      <path d="M-12 0A12 12 0 0 1 12 0M-24 4Q-12 0 0 4T24 4M-20 10Q-10 6 0 10T20 10M-14 16Q-7 12 0 16T14 16" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 21, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.6}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 12H20M14 6L20 12L14 18" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 17, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.6}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M6 9L12 15L18 9" />
    </svg>
  )
}

export function SearchIcon({ size = 21, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.6}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10" />
    </svg>
  )
}

export function MenuIcon({ size = 22, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.7}
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 7H20M4 12H20M4 17H20" />
    </svg>
  )
}

export function PauseIcon({ size = 15, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}

export function PlayIcon({ size = 15, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M7 4.5L19 12L7 19.5V4.5Z" />
    </svg>
  )
}
