import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getAllProducts, formatPrice } from '@/lib/data'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import WishlistButton from '@/components/ui/WishlistButton'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'New Arrivals',
  description: 'Discover the latest additions to PIQUÉ — new luxury pickleball jewelry crafted in 18k gold and diamonds.',
}

export default function NewArrivalsPage() {
  const newProducts = getAllProducts().filter(p => p.labels.includes('new'))

  return (
    <div className="bg-black min-h-screen">
      {/* Hero banner */}
      <div className="relative overflow-hidden" style={{ minHeight: '55vh' }}>
        <img
          src="https://images.unsplash.com/photo-1601045616457-a587336a68c7?w=1600&h=900&fit=crop&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/75 md:via-black/65 md:to-black/30" />

        <div className="container-luxury relative z-10 pt-32 md:pt-40 pb-20">
          <AnimatedSection className="flex items-center gap-2 mb-8">
            <Link href="/" className="flex items-center gap-1.5 font-sans text-[0.6rem] text-silver/70 tracking-wide hover:text-gold transition-colors duration-300">
              <ArrowLeft aria-hidden="true" size={10} /> Home
            </Link>
            <span className="text-ivory/55" aria-hidden="true">/</span>
            <span className="label-brand text-gold-light text-[0.6rem]">New Arrivals</span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="label-brand text-gold-light text-[0.6rem] mb-4">Just Landed</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-4">New Arrivals</h1>
            <p className="font-serif text-xl md:text-2xl text-ivory/85 italic mb-6 max-w-md">
              The latest pieces from the PIQUÉ atelier.
            </p>
            <p className="font-sans text-sm text-ivory/85 leading-relaxed max-w-lg">
              Each new addition is crafted with the same uncompromising standards — 18k gold, hand-finished
              surfaces, and designs that honour the spirit of the game.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Products grid */}
      <div className="container-luxury py-14 md:py-20">
        <h2 className="sr-only">Pieces</h2>
        <AnimatedSection className="mb-10">
          <p className="font-sans text-xs text-silver/70">{newProducts.length} new {newProducts.length === 1 ? 'piece' : 'pieces'}</p>
        </AnimatedSection>

        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 md:gap-y-16">
          {newProducts.map(product => (
            <StaggerItem key={product.id}>
              <div className="group relative">
                <div className="relative aspect-product overflow-hidden bg-charcoal product-card mb-4">
                  <img
                    src={product.images[0]?.url}
                    alt={product.images[0]?.alt || product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
                  />
                  <div className="card-overlay" />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {product.labels.slice(0, 2).map(l => <Badge key={l} label={l} size="xs" />)}
                  </div>
                  <WishlistButton productId={product.id} productName={product.name} />
                  {/* Repeats the product link below, so the keyboard and screen readers skip it */}
                  <div className="quick-view z-10" aria-hidden="true">
                    <Button variant="gold" size="sm" href={`/products/${product.slug}`} tabIndex={-1}>Quick View</Button>
                  </div>
                </div>
                <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
                  <p className="label-brand text-silver/70 text-[0.55rem] mb-0.5">{product.collection.toUpperCase()}</p>
                  <h3 className="font-serif text-lg text-ivory group-hover/link:text-gold transition-colors duration-300">{product.name}</h3>
                  {product.subtitle && <p className="font-sans text-xs text-silver/70">{product.subtitle}</p>}
                  <p className="font-sans text-sm text-ivory pt-1">
                    {product.priceRange ? `From ${formatPrice(product.priceRange.min)}` : formatPrice(product.variants[0]?.price ?? product.price)}
                  </p>
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Bottom nav */}
      <div className="bg-charcoal border-t border-white/10 py-12">
        <div className="container-luxury flex items-center justify-between">
          <Link href="/collections" className="flex items-center gap-2 font-sans text-xs text-silver/70 tracking-editorial uppercase hover:text-gold transition-colors group">
            <ArrowLeft aria-hidden="true" size={13} className="group-hover:-translate-x-1 transition-transform duration-300" /> All Collections
          </Link>
          <Link href="/drops" className="flex items-center gap-2 font-sans text-xs text-gold tracking-editorial uppercase hover:text-gold-light transition-colors group">
            Exclusive Drops <ArrowRight aria-hidden="true" size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  )
}
