'use client'

import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { getFeaturedProducts, formatPrice, getCollectionBySlug } from '@/lib/data'
import type { Product } from '@/lib/types'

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
        <button
          className="absolute top-3 right-3 z-10 p-1.5 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white/20"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={14} className="text-ivory" strokeWidth={1.5} />
        </button>

        {/* Discover CTA */}
        <div className="quick-view z-10">
          <Button variant="gold" size="sm" href={`/products/${product.slug}`}>
            Discover the Story
          </Button>
        </div>
      </div>

      {/* Product info — story-first */}
      <div className="space-y-1">
        {/* Metal swatches */}
        {product.variants.length > 1 && (
          <div className="flex items-center gap-1.5 mb-2">
            {product.variants.map(v => (
              <div
                key={v.id}
                title={v.name}
                className="w-3 h-3 rounded-full border border-black/10 cursor-pointer hover:scale-125 transition-transform duration-200"
                style={{ background: metalColors[v.metalType] ?? '#C9A84C' }}
              />
            ))}
          </div>
        )}

        <Link href={`/products/${product.slug}`} className="block group/link">
          {/* Collection name */}
          <p className="label-brand text-black/30 text-[0.55rem] mb-0.5">
            {collection?.name?.toUpperCase() ?? product.collection.toUpperCase()}
          </p>

          {/* Product name */}
          <h3 className="font-serif text-lg text-black group-hover/link:text-gold transition-colors duration-300 leading-tight">
            {product.name}
          </h3>

          {/* Story snippet — editorial voice */}
          <p className="font-serif text-xs italic text-black/40 mt-1 leading-relaxed line-clamp-2">
            {product.storySnippet}
          </p>
        </Link>

        {/* Price — secondary */}
        <div className="flex items-center justify-between pt-2">
          <p className="font-sans text-[0.7rem] text-black/40 tracking-wide">
            {product.priceRange
              ? `From ${formatPrice(product.priceRange.min)}`
              : formatPrice(product.variants[0]?.price ?? product.price)}
          </p>
          {product.isCustomizable && (
            <span className="label-brand text-gold text-[0.5rem]">Customizable</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function BestSellers() {
  const products = getFeaturedProducts()

  return (
    <section className="bg-ivory-warm py-24 md:py-32">
      <div className="container-luxury">
        {/* Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="label-brand text-black/40 mb-4">Featured Pieces</p>
            <h2 className="font-serif text-display-md text-black leading-tight">
              Stories Worth Wearing
            </h2>
          </div>
          <Link
            href="/collections"
            className="group flex items-center gap-2 font-sans text-xs text-black/40 tracking-editorial uppercase hover:text-gold transition-colors duration-300"
          >
            View All Pieces
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        {/* Category pills */}
        <AnimatedSection delay={0.1} className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
          {['All', 'Pendants', 'Bracelets', 'Rings', 'Earrings'].map((cat, i) => (
            <button
              key={cat}
              className={`flex-shrink-0 font-sans text-[0.6rem] tracking-luxury uppercase px-4 py-2 border transition-colors duration-300 ${
                i === 0
                  ? 'bg-black text-ivory border-black'
                  : 'bg-transparent text-black/50 border-black/20 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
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
          <Button variant="outline" size="lg" href="/collections">
            Explore All Pieces
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
