'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { Heart, ArrowRight, X } from 'lucide-react'
import { useWishlist } from '@/contexts/WishlistContext'
import { products, formatPrice } from '@/lib/data'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function WishlistPage() {
  const { items, removeItem } = useWishlist()
  const wishlistProducts = products.filter((p) => items.includes(p.id))
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [message, setMessage] = useState('')

  // The button disappears with the piece, so move focus to the heading and say what happened
  const handleRemove = (id: string, name: string) => {
    removeItem(id)
    setMessage(`${name} removed from your wishlist`)
    headingRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="pt-32 md:pt-40 pb-12 border-b border-white/5">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold/80 text-[0.6rem] mb-3">Your Account</p>
            <h1 ref={headingRef} tabIndex={-1} className="font-serif text-display-lg text-ivory leading-tight">
              Wishlist{' '}
              <span className="font-sans text-lg text-ivory/55">
                ({wishlistProducts.length})
              </span>
            </h1>
            <p role="status" className="sr-only">{message}</p>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-luxury py-12 md:py-20">
        {wishlistProducts.length === 0 ? (
          <AnimatedSection className="text-center py-20">
            <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart aria-hidden="true" size={28} className="text-ivory/55" strokeWidth={1} />
            </div>
            <h2 className="font-serif text-2xl text-ivory mb-3">Your wishlist is empty</h2>
            <p className="font-sans text-sm text-ivory/55 mb-10 max-w-sm mx-auto">
              Save pieces you love by tapping the heart icon on any product.
            </p>
            <Button variant="gold" size="lg" href="/collections">
              Browse Collections <ArrowRight aria-hidden="true" size={14} />
            </Button>
          </AnimatedSection>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
            <h2 className="sr-only">Saved pieces</h2>
            {wishlistProducts.map((product) => (
              <div key={product.id} className="group relative">
                <div className="relative aspect-product overflow-hidden bg-charcoal product-card mb-4">
                  <img
                    src={product.images[0]?.url}
                    alt={product.images[0]?.alt || product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
                  />
                  <div className="card-overlay" />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {product.labels.slice(0, 2).map((l) => (
                      <Badge key={l} label={l} size="xs" />
                    ))}
                  </div>
                  {/* Remove from wishlist */}
                  <button
                    type="button"
                    onClick={() => handleRemove(product.id, product.name)}
                    className="absolute top-3 right-3 z-10 p-1.5 bg-black/60 backdrop-blur-sm hover:bg-red-700 transition-colors"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <X aria-hidden="true" size={13} className="text-ivory" strokeWidth={1.5} />
                  </button>
                  {/* Repeats the product link below, so the keyboard and screen readers skip it */}
                  <div className="quick-view z-10" aria-hidden="true">
                    <Button variant="gold" size="sm" href={`/products/${product.slug}`} tabIndex={-1}>
                      View Product
                    </Button>
                  </div>
                </div>
                <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
                  <p className="label-brand text-silver/70 text-[0.55rem] mb-0.5">
                    {product.collection.toUpperCase()}
                  </p>
                  <h3 className="font-serif text-lg text-ivory group-hover/link:text-gold transition-colors duration-300">
                    {product.name}
                  </h3>
                  {product.subtitle && (
                    <p className="font-sans text-xs text-silver/70">{product.subtitle}</p>
                  )}
                  <p className="font-sans text-sm text-ivory pt-1">
                    {product.priceRange
                      ? `From ${formatPrice(product.priceRange.min)}`
                      : formatPrice(product.variants[0]?.price ?? product.price)}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
