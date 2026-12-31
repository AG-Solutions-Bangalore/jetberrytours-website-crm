import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

export type ButtonVariant = 'primary' | 'gold' | 'glass' | 'outline'
export type ButtonSize = 'md' | 'responsive'

const BASE_BUTTON =
  'group/btn inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full font-sans font-bold no-underline transition-all duration-300 motion-safe:hover:-translate-y-1 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 motion-safe:hover:[&_svg]:-rotate-[35deg]'

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: 'h-[54px] gap-3.5 px-6 text-[15px]',
  responsive: 'h-[44px] gap-2 px-3.5 text-[13.5px] sm:h-[54px] sm:gap-3.5 sm:px-6 sm:text-[15px]',
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'border-0 bg-forest-mid text-white shadow-[var(--shadow-btn)]',
  gold: 'border-0 bg-[linear-gradient(155deg,#ffedbd,#edb567)] text-[#312214] shadow-[var(--shadow-btn-gold)]',
  glass:
    'border border-white/45 bg-white/10 text-white backdrop-blur-md shadow-[inset_0_1px_#ffffff44,0_13px_22px_#07191528] hover:border-terracotta-hover hover:bg-terracotta-hover hover:text-white',
  outline:
    'border border-[#85978a] bg-transparent text-inherit shadow-none hover:border-terracotta-hover hover:bg-terracotta-hover hover:text-white',
}

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_BUTTON} ${SIZE_CLASS[size]} ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

type ButtonLinkProps = BaseProps & Omit<LinkProps, 'className'>

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${BASE_BUTTON} ${SIZE_CLASS[size]} ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  )
}
