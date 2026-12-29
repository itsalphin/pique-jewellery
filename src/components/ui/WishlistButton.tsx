'use client'

import { Heart } from 'lucide-react'
import { clsx } from 'clsx'
import { useWishlist } from '@/contexts/WishlistContext'

interface WishlistButtonProps {
  productId: string
  productName: string
  variant?: 'card' | 'box'
}

const variants = {
  // On a product card: hidden until the card is hovered or the button gets keyboard focus.
  // Touch screens can't hover, so there it always shows.
  card:
    'absolute top-3 right-3 z-10 p-1.5 bg-black/60 text-ivory hover:text-gold backdrop-blur-sm transition duration-300 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100 [@media(hover:none)]:opacity-100',
  // Next to "Add to Cart" on the product page
  box:
    'flex-shrink-0 w-12 h-12 border border-white/40 text-ivory flex items-center justify-center hover:border-gold hover:text-gold transition-colors',
}

export default function WishlistButton({ productId, productName, variant = 'card' }: WishlistButtonProps) {
  const { hasItem, toggleItem } = useWishlist()
  const saved = hasItem(productId)

  return (
    <button
      type="button"
      onClick={() => toggleItem(productId)}
      aria-label={`Save ${productName} to wishlist`}
      aria-pressed={saved}
      className={clsx(variants[variant])}
    >
      <Heart aria-hidden="true" size={variant === 'box' ? 18 : 13} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
