import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

export type ButtonVariant = 'primary' | 'gold' | 'glass' | 'outline'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'atlas-btn',
  gold: 'atlas-btn atlas-btn-gold',
  glass: 'atlas-btn atlas-btn-glass',
  outline: 'atlas-btn atlas-btn-outline',
}

interface BaseProps {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`${VARIANT_CLASS[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

type ButtonLinkProps = BaseProps & Omit<LinkProps, 'className'>

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={`${VARIANT_CLASS[variant]} ${className}`} {...props}>
      {children}
    </Link>
  )
}
