import { clsx } from 'clsx'
import type { ProductLabel } from '@/lib/types'

interface BadgeProps {
  label: ProductLabel | string
  size?: 'xs' | 'sm'
  className?: string
}

const labelConfig: Record<string, { text: string; classes: string }> = {
  new:        { text: 'New',        classes: 'bg-gold text-black' },
  limited:    { text: 'Limited',    classes: 'bg-black text-gold border border-gold/30' },
  bestseller: { text: 'Best Seller', classes: 'bg-ivory text-black' },
  custom:     { text: 'Custom',     classes: 'bg-charcoal text-silver border border-silver/20' },
  exclusive:  { text: 'Exclusive',  classes: 'bg-gold-dark text-ivory' },
  'sold-out': { text: 'Sold Out',   classes: 'bg-charcoal-light text-silver/60 line-through' },
}

const sizeClasses = {
  xs: 'px-2 py-0.5 text-[0.55rem]',
  sm: 'px-2.5 py-1 text-[0.6rem]',
}

export default function Badge({ label, size = 'xs', className }: BadgeProps) {
  const config = labelConfig[label] ?? { text: label, classes: 'bg-charcoal text-ivory' }

  return (
    <span
      className={clsx(
        'inline-block font-sans font-medium tracking-luxury uppercase leading-none',
        sizeClasses[size],
        config.classes,
        className
      )}
    >
      {config.text}
    </span>
  )
}
