'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import WishlistButton from '@/components/ui/WishlistButton'
import { getFeaturedProducts, formatPrice, getCollectionBySlug } from '@/lib/data'
import type { Product, ProductCategory } from '@/lib/types'

const categories: { label: string; value: ProductCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pendants', value: 'pendant' },
  { label: 'Bracelets', value: 'bracelet' },
  { label: 'Rings', value: 'ring' },
  { label: 'Earrings', value: 'earrings' },
]

const metalColors: Record<string, string> = {
  'yellow-gold': '#C9A84C',
  'white-gold':  '#C8C8C8',
  'rose-gold':   '#C9785A',
  'black-gold':  '#1A1A1A',
  'sterling-silver': '#B8B8B8',
}

function ProductCard({ product }: { product: Product }) {
  const collection = getCollectionBySlug(product.collection)

  return (
    <div className="group relative">
      {/* Image container */}
      <div className="relative aspect-product overflow-hidden bg-ivory-warm product-card mb-4">
        {/* Product image */}
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt || product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="card-overlay" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.labels.slice(0, 2).map(label => (
            <Badge key={label} label={label} size="xs" />
          ))}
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

      {/* Product info — story-first */}
      <div className="space-y-1">
        {/* Metal swatches */}
        {product.variants.length > 1 && (
          // The dots are only colors, so the metals are also given as text
          <div className="flex items-center gap-1.5 mb-2" role="img" aria-label={`Available in ${product.variants.map(v => v.name).join(', ')}`}>
            {product.variants.map(v => (
              <div
                key={v.id}
                title={v.name}
                className="w-3 h-3 rounded-full border border-black/40"
                style={{ background: metalColors[v.metalType] ?? '#C9A84C' }}
              />
            ))}
          </div>
        )}

        <Link href={`/products/${product.slug}`} className="block group/link">
          {/* Collection name */}
          <p className="label-brand text-black/65 text-[0.55rem] mb-0.5">
            {collection?.name?.toUpperCase() ?? product.collection.toUpperCase()}
          </p>

          {/* Product name */}
          <h3 className="font-serif text-lg text-black group-hover/link:text-gold-deep transition-colors duration-300 leading-tight">
            {product.name}
          </h3>

          {/* Story snippet — editorial voice */}
          <p className="font-serif text-xs italic text-black/65 mt-1 leading-relaxed line-clamp-2">
            {product.storySnippet}
          </p>
        </Link>

        {/* Price — secondary */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 pt-2">
          <p className="font-sans text-[0.7rem] text-black/65 tracking-wide">
            {product.priceRange
              ? `From ${formatPrice(product.priceRange.min)}`
              : formatPrice(product.variants[0]?.price ?? product.price)}
          </p>
          {product.isCustomizable && (
            <span className="label-brand text-gold-deep text-[0.5rem]">Customizable</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function BestSellers() {
  const [category, setCategory] = useState<ProductCategory | 'all'>('all')
  const products = getFeaturedProducts().filter(p => category === 'all' || p.category === category)

  return (
    <section className="bg-ivory-warm py-24 md:py-32">
      <div className="container-luxury">
        {/* Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="label-brand text-black/65 mb-4">Featured Pieces</p>
            <h2 className="font-serif text-display-md text-black leading-tight">
              Stories Worth Wearing
            </h2>
          </div>
          <Link
            href="/collections"
            className="group flex items-center gap-2 font-sans text-xs text-black/65 tracking-editorial uppercase hover:text-gold-deep transition-colors duration-300"
          >
            View All Pieces
            <ArrowRight aria-hidden="true" size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        {/* Category pills */}
        <AnimatedSection delay={0.1} className="mb-10">
          <div role="group" aria-label="Show" className="flex flex-wrap items-center gap-2">
            {categories.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                aria-pressed={category === value}
                className={`flex-shrink-0 font-sans text-[0.6rem] tracking-luxury uppercase px-4 py-2 border transition-colors duration-300 ${
                  category === value
                    ? 'bg-black text-ivory border-black'
                    : 'bg-transparent text-black/70 border-black/20 hover:border-black hover:text-black'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">{products.length} {products.length === 1 ? 'piece' : 'pieces'} shown</p>
        </AnimatedSection>

        {/* Product grid */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 md:gap-y-16">
          {products.map(product => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Load more */}
        <AnimatedSection delay={0.2} className="mt-16 text-center">
          <Button variant="outlineDark" size="lg" href="/collections">
            Explore All Pieces
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
