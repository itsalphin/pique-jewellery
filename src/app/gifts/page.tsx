'use client'

import Link from 'next/link'
import { ArrowRight, Gift, PenLine, Package, Phone } from 'lucide-react'
import { getAllProducts, formatPrice } from '@/lib/data'
import type { Product } from '@/lib/types'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

interface PriceTier {
  label: string
  range: string
  filter: (p: Product) => boolean
}

const priceTiers: PriceTier[] = [
  { label: 'Under $2,000', range: 'Everyday luxury', filter: (p) => p.price < 2000 },
  { label: '$2,000 – $5,000', range: 'Statement pieces', filter: (p) => p.price >= 2000 && p.price < 5000 },
  { label: '$5,000 – $10,000', range: 'Collector\'s tier', filter: (p) => p.price >= 5000 && p.price < 10000 },
  { label: '$10,000+', range: 'Investment pieces', filter: (p) => p.price >= 10000 },
]

const giftFeatures = [
  {
    icon: Package,
    title: 'Luxury Packaging',
    description: 'Every piece arrives in our signature black lacquer box with suede interior and branded ribbon — ready to gift without additional wrapping.',
  },
  {
    icon: PenLine,
    title: 'Handwritten Note',
    description: 'Include a handwritten note on our heavy-stock card, sealed in a gold-embossed envelope. Complimentary with every order.',
  },
  {
    icon: Gift,
    title: 'Custom Engraving',
    description: 'Add a personal inscription — a name, date, or message — laser-engraved with precision on select pieces.',
  },
  {
    icon: Phone,
    title: 'Gift Concierge',
    description: 'Not sure what to choose? Our concierge team will guide you through our collection and help select the perfect piece.',
  },
]

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative">
      <div className="relative aspect-product overflow-hidden bg-charcoal product-card mb-4">
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt || product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
        />
        <div className="card-overlay" />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.labels.slice(0, 2).map(l => <Badge key={l} label={l} />)}
        </div>

        {/* Repeats the product link below, so the keyboard and screen readers skip it */}
        <div className="quick-view z-10" aria-hidden="true">
          <Button variant="gold" size="sm" href={`/products/${product.slug}`} tabIndex={-1}>
            Quick View
          </Button>
        </div>
      </div>

      <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
        <p className="label-brand text-silver/70 text-[0.55rem] mb-0.5">{product.collection.toUpperCase()}</p>
        <h3 className="font-serif text-lg text-ivory group-hover/link:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        {product.subtitle && (
          <p className="font-sans text-xs text-silver/70">{product.subtitle}</p>
        )}
        <p className="font-sans text-sm text-ivory pt-1">
          {formatPrice(product.price)}
        </p>
      </Link>
    </div>
  )
}

export default function GiftsPage() {
  const allProducts = getAllProducts()

  return (
    <div className="bg-black min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden bg-black" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-black to-black" />
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
          <div className="w-[70vw] max-w-[800px] aspect-square rounded-full border border-gold" />
        </div>
        <div className="container-luxury relative z-10 pt-32 md:pt-44 pb-20 flex flex-col items-center text-center">
          <AnimatedSection>
            <p className="label-brand text-gold mb-6">Gift Guide</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-6">
              The Art of<br />
              <em className="italic text-gold/80">Gifting</em>
            </h1>
            <p className="font-sans text-sm text-silver/70 leading-relaxed max-w-lg mx-auto mb-10">
              Whether marking a championship, celebrating a milestone, or simply showing someone
              they matter — a piece of PIQUÉ is a gift that carries weight, meaning, and
              permanence.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="gold" size="lg" href="#tiers">
                Browse by Price
              </Button>
              <Button variant="ghost" size="lg" href="/gifts/cards">
                Gift Cards
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Price tier sections */}
      <div id="tiers">
        {priceTiers.map((tier, index) => {
          const tierProducts = allProducts.filter(tier.filter)
          if (tierProducts.length === 0) return null

          return (
            <section
              key={tier.label}
              className={index % 2 === 0 ? 'bg-black py-20 md:py-28' : 'bg-charcoal py-20 md:py-28'}
            >
              <div className="container-luxury">
                <AnimatedSection className="mb-14">
                  <p className="label-brand text-gold/80 text-[0.6rem] mb-3">{tier.range}</p>
                  <h2 className="font-serif text-display-md text-ivory leading-tight">
                    {tier.label}
                  </h2>
                </AnimatedSection>

                <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 md:gap-y-16">
                  {tierProducts.map(product => (
                    <StaggerItem key={product.id}>
                      <ProductCard product={product} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </section>
          )
        })}
      </div>

      {/* Gift features */}
      <section className="bg-black py-24 md:py-32">
        <div className="container-luxury">
          <AnimatedSection className="text-center mb-16">
            <p className="label-brand text-gold mb-4">The PIQUÉ Experience</p>
            <h2 className="font-serif text-display-md text-ivory leading-tight">
              Every Detail,<br />
              <em className="italic text-gold/80">Considered</em>
            </h2>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {giftFeatures.map(feature => (
              <StaggerItem key={feature.title}>
                <div className="bg-charcoal border border-white/10 p-8 h-full">
                  <feature.icon aria-hidden="true" size={24} className="text-gold mb-6" strokeWidth={1.5} />
                  <h3 className="font-serif text-lg text-ivory mb-3">{feature.title}</h3>
                  <p className="font-sans text-xs text-silver/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Gift card CTA */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="container-luxury">
          <AnimatedSection className="max-w-2xl mx-auto text-center">
            <p className="label-brand text-gold mb-6">The Perfect Choice</p>
            <h2 className="font-serif text-display-md text-ivory leading-tight mb-6">
              PIQUÉ Gift Cards
            </h2>
            <p className="font-sans text-sm text-silver/70 leading-relaxed mb-10">
              When you want to give the gift of choice, our digital gift cards are delivered
              instantly via email in denominations from $500 to $10,000. Beautifully designed,
              never expire, and redeemable across our entire collection.
            </p>
            <ul aria-label="Gift card amounts" className="flex items-center justify-center gap-4 flex-wrap">
              {['$500', '$1,000', '$2,500', '$5,000', '$10,000'].map(amount => (
                <li
                  key={amount}
                  className="font-sans text-[0.65rem] text-ivory/70 tracking-luxury uppercase px-4 py-2 border border-white/10"
                >
                  {amount}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button variant="gold" size="lg" href="/gifts/cards">
                Purchase Gift Card
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Bottom navigation */}
      <div className="bg-black border-t border-white/10 py-12">
        <div className="container-luxury flex items-center justify-between">
          <Link href="/collections" className="flex items-center gap-2 font-sans text-xs text-silver/70 tracking-editorial uppercase hover:text-gold transition-colors group">
            Explore Collections
            <ArrowRight aria-hidden="true" size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link href="/custom" className="flex items-center gap-2 font-sans text-xs text-gold tracking-editorial uppercase hover:text-gold-light transition-colors group">
            Custom Order
            <ArrowRight aria-hidden="true" size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  )
}
