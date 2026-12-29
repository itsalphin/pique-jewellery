'use client'

import Link from 'next/link'
import { type ReactNode } from 'react'
import { clsx } from 'clsx'

interface ButtonProps {
  children: ReactNode
  variant?: 'gold' | 'ghost' | 'dark' | 'outline' | 'outlineDark' | 'text'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  fullWidth?: boolean
  className?: string
  external?: boolean
  tabIndex?: number
}

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-luxury uppercase transition-all duration-300 ease-luxury select-none disabled:opacity-50 disabled:cursor-not-allowed'

const variants = {
  gold:
    'bg-gold text-black hover:bg-gold-light active:bg-gold-dark border border-gold hover:border-gold-light shadow-gold-sm',
  ghost:
    'bg-transparent text-ivory border border-ivory/30 hover:border-ivory hover:text-ivory active:opacity-80',
  dark:
    'bg-black text-ivory border border-white/10 hover:border-gold/40 hover:text-gold active:opacity-80',
  outline:
    'bg-transparent text-ivory border border-ivory/30 hover:border-ivory hover:bg-ivory hover:text-black active:opacity-80',
  outlineDark: // for the light sections, where ivory text can't be seen
    'bg-transparent text-black border border-black/50 hover:border-black hover:bg-black hover:text-ivory active:opacity-80',
  text:
    'bg-transparent text-gold p-0 tracking-editorial hover:text-gold-light underline-offset-4 hover:underline',
}

const sizes = {
  sm: 'px-5 py-2.5 text-[0.6rem]',
  md: 'px-7 py-3 text-[0.65rem]',
  lg: 'px-10 py-4 text-[0.7rem]',
}

export default function Button({
  children,
  variant = 'gold',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  className,
  external,
  tabIndex,
}: ButtonProps) {
  const classes = clsx(
    base,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
  )

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} tabIndex={tabIndex}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} tabIndex={tabIndex}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} tabIndex={tabIndex}>
      {children}
    </button>
  )
}
