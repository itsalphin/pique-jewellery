'use client'

import { useState } from 'react'
import Link from 'next/link'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import WishlistButton from '@/components/ui/WishlistButton'
import { formatPrice } from '@/lib/data'
import type { Product, Collection, ProductCategory } from '@/lib/types'

const metalColors: Record<string, string> = {
  'yellow-gold': '#C9A84C',
  'white-gold': '#C8C8C8',
  'rose-gold': '#C9785A',
  'black-gold': '#1A1A1A',
  'sterling-silver': '#B8B8B8',
}

const categoryLabels: Record<string, string> = {
  pendant: 'Pendants',
  bracelet: 'Bracelets',
  ring: 'Rings',
  earrings: 'Earrings',
  set: 'Sets',
}

interface Props {
  products: Product[]
  collection: Collection
}

export default function CollectionProductGrid({ products, collection }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const isWhisper = collection.tier === 'whisper'
  const cardBg = isWhisper ? 'bg-white' : 'bg-charcoal'
  const headingColor = isWhisper ? 'text-charcoal' : 'text-ivory'
  const bodyColor = isWhisper ? 'text-charcoal/75' : 'text-silver/70'
  const pageBg = isWhisper ? 'bg-whisper-light' : 'bg-black'
  const borderColor = isWhisper ? 'border-whisper-muted/20' : 'border-white/10'

  // Get unique categories from products
  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <>
      {/* Toolbar with filtering */}
      <div className={`border-b ${borderColor} ${pageBg}`}>
        <div className="container-luxury flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
          {/* Category filter pills */}
          <div role="group" aria-label="Show" className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat
              const label = cat === 'all' ? 'All Pieces' : categoryLabels[cat] ?? cat

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`flex-shrink-0 font-sans text-[0.6rem] tracking-luxury uppercase px-4 py-2 border transition-colors duration-300 ${
                    isActive
                      ? isWhisper
                        ? 'bg-charcoal text-ivory border-charcoal'
                        : 'bg-ivory text-black border-ivory'
                      : isWhisper
                        ? 'bg-transparent text-charcoal/75 border-charcoal/15 hover:border-charcoal/40 hover:text-charcoal'
                        : 'bg-transparent text-silver/70 border-white/10 hover:border-white/30 hover:text-ivory'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <p role="status" className={`font-sans text-xs ${bodyColor}`}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </div>

      {/* Products grid */}
      <div className="container-luxury py-14 md:py-20">
        <h2 className="sr-only">Pieces in this collection</h2>
        {filteredProducts.length > 0 ? (
          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 md:gap-y-16">
            {filteredProducts.map(product => (
              <StaggerItem key={product.id}>
                <div className="group relative">
                  {/* Image */}
                  <div className={`relative aspect-product overflow-hidden ${cardBg} product-card mb-4`}>
                    <img
                      src={product.images[0]?.url}
                      alt={product.images[0]?.alt || product.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
                    />
                    <div className="card-overlay" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {product.labels.slice(0, 2).map(l => <Badge key={l} label={l} />)}
                    </div>

                    {/* Wishlist */}
                    <WishlistButton productId={product.id} productName={product.name} />

                    {/* Discover CTA */}
                    {/* Repeats the product link below, so the keyboard and screen readers skip it */}
                    <div className="quick-view z-10" aria-hidden="true">
                      <Button variant="gold" size="sm" href={`/products/${product.slug}`} tabIndex={-1}>
                        Discover the Story
                      </Button>
                    </div>
                  </div>

                  {/* Info — story-first */}
                  <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
                    {/* Variant swatches */}
                    {product.variants.length > 1 && (
                      // The dots are only colors, so the metals are also given as text
                      <div className="flex items-center gap-1.5 mb-2" role="img" aria-label={`Available in ${product.variants.map(v => v.name).join(', ')}`}>
                        {product.variants.map(v => (
                          <div
                            key={v.id}
                            title={v.name}
                            className={`w-3 h-3 rounded-full border ${isWhisper ? 'border-black/40' : 'border-white/40'}`}
                            style={{ background: metalColors[v.metalType] ?? '#C9A84C' }}
                          />
                        ))}
                      </div>
                    )}

                    <h3 className={`font-serif text-lg ${headingColor} ${isWhisper ? 'group-hover/link:text-gold-deep' : 'group-hover/link:text-gold'} transition-colors duration-300`}>
                      {product.name}
                    </h3>

                    {/* Story snippet */}
                    <p className={`font-serif text-xs italic ${bodyColor} leading-relaxed line-clamp-2`}>
                      {product.storySnippet}
                    </p>

                    {/* Price — subtle */}
                    <p className={`font-sans text-[0.7rem] ${bodyColor} pt-1.5`}>
                      {product.priceRange
                        ? `From ${formatPrice(product.priceRange.min)}`
                        : formatPrice(product.variants[0]?.price ?? product.price)}
                    </p>
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          /* Empty state */
          <div className="text-center py-24">
            <p className={`font-serif text-2xl ${bodyColor} mb-4`}>
              {collection.mood.microCopy.emptyState}
            </p>
            <Button variant={isWhisper ? 'outlineDark' : 'outline'} href="/membership">Notify Me</Button>
          </div>
        )}
      </div>
    </>
  )
}
