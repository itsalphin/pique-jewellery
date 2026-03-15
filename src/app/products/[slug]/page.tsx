import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Heart, Share2, Shield, Truck, RotateCcw, Star, ChevronDown } from 'lucide-react'
import { getProductBySlug, products, formatPrice } from '@/lib/data'
import { breadcrumbJsonLd } from '@/lib/seo'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import ProductPageClient from './ProductPageClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return {
    title: product.metaTitle ?? `${product.name} — ${product.subtitle ?? 'Luxury Jewelry'}`,
    description: product.metaDescription ?? product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.map(i => ({ url: i.url, alt: i.alt })),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: product.images[0]?.url,
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: { '@type': 'Brand', name: 'PIQUÉ' },
    image: product.images.map(i => i.url),
    offers: product.variants.map(v => ({
      '@type': 'Offer',
      price: v.price,
      priceCurrency: 'USD',
      availability: v.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'PIQUÉ' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 5, unitCode: 'DAY' } },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
      },
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: '12',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="bg-black min-h-screen">
        {/* Dark header spacer — provides dark background behind the absolute navbar */}
        <div className="bg-black" style={{ height: '160px' }} />

        {/* Breadcrumb */}
        <div className="border-b border-white/5 bg-black">
          <div className="container-luxury py-4 flex items-center gap-2">
            <Link href="/" className="font-sans text-[0.6rem] text-ivory/30 hover:text-gold transition-colors tracking-wide">Home</Link>
            <span className="text-ivory/20">/</span>
            <Link href="/collections" className="font-sans text-[0.6rem] text-ivory/30 hover:text-gold transition-colors tracking-wide">Collections</Link>
            <span className="text-ivory/20">/</span>
            <Link href={`/collections/${product.collection}`} className="font-sans text-[0.6rem] text-ivory/30 hover:text-gold transition-colors tracking-wide capitalize">{product.collection}</Link>
            <span className="text-ivory/20">/</span>
            <span className="font-sans text-[0.6rem] text-ivory/60 tracking-wide">{product.name}</span>
          </div>
        </div>

        {/* Product layout */}
        <div className="container-luxury py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* Gallery — left 7 columns */}
            <div className="lg:col-span-7">
              <ProductPageClient product={product} />
            </div>

            {/* Product info — right 5 columns */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <AnimatedSection direction="right">
                {/* Labels */}
                <div className="flex items-center gap-2 mb-5">
                  {product.labels.map(l => <Badge key={l} label={l} size="sm" />)}
                </div>

                {/* Collection */}
                <Link
                  href={`/collections/${product.collection}`}
                  className="label-brand text-gold/70 text-[0.6rem] hover:text-gold transition-colors block mb-2"
                >
                  {product.collection.toUpperCase()} COLLECTION
                </Link>

                {/* Name */}
                <h1 className="font-serif text-display-sm text-ivory leading-tight mb-1">
                  {product.name}
                </h1>
                {product.subtitle && (
                  <p className="font-sans text-sm text-silver/40 mb-5">{product.subtitle}</p>
                )}

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={11} fill="#C9A84C" className="text-gold" />
                    ))}
                  </div>
                  <span className="font-sans text-xs text-silver/40">5.0 (12 reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <p className="font-serif text-3xl text-ivory mb-1">
                    {product.priceRange
                      ? `From ${formatPrice(product.priceRange.min)}`
                      : formatPrice(product.variants[0]?.price ?? product.price)}
                  </p>
                  <p className="font-sans text-xs text-ivory/30">
                    Free shipping · {product.shippingDays}
                  </p>
                </div>

                {/* Variant selector */}
                {product.variants.length > 1 && (
                  <div className="mb-6">
                    <p className="label-brand text-silver/50 text-[0.6rem] mb-3">Metal</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((v, i) => (
                        <button
                          key={v.id}
                          className={`px-4 py-2 font-sans text-[0.6rem] tracking-wide border transition-all duration-300 ${
                            i === 0
                              ? 'border-white bg-white text-black'
                              : 'border-white/10 text-ivory/60 hover:border-white hover:text-ivory'
                          } ${!v.inStock ? 'opacity-40 cursor-not-allowed line-through' : ''}`}
                          disabled={!v.inStock}
                        >
                          {v.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom options */}
                {product.isCustomizable && product.customOptions?.map(opt => (
                  <div key={opt.id} className="mb-6">
                    <p className="label-brand text-silver/50 text-[0.6rem] mb-3">
                      {opt.label} {opt.required && <span className="text-gold">*</span>}
                    </p>
                    {opt.type === 'engraving' ? (
                      <input
                        type="text"
                        placeholder={opt.placeholder}
                        maxLength={opt.maxLength}
                        className="input-luxury"
                      />
                    ) : opt.choices && (
                      <div className="flex flex-wrap gap-2">
                        {opt.choices.map(c => (
                          <button
                            key={c.id}
                            className="px-3 py-1.5 font-sans text-[0.6rem] border border-white/10 hover:border-gold hover:text-gold transition-colors"
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Add to cart */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Button variant="gold" size="lg" fullWidth href="#">
                    Add to Cart
                  </Button>
                  <button className="flex-shrink-0 w-12 h-12 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                    <Heart size={18} strokeWidth={1.5} />
                  </button>
                  <button className="flex-shrink-0 w-12 h-12 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                    <Share2 size={18} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Gift option */}
                <div className="border border-gold/20 bg-gold/5 px-4 py-3 flex items-center gap-3 mb-8">
                  <span className="text-gold text-lg">🎁</span>
                  <div>
                    <p className="font-sans text-xs text-ivory font-medium">Send as a gift</p>
                    <p className="font-sans text-[0.6rem] text-silver/40">Add gifting at checkout</p>
                  </div>
                </div>

                {/* Trust row */}
                <div className="grid grid-cols-3 gap-3 mb-8 py-6 border-t border-b border-white/5">
                  {[
                    { icon: Truck, label: 'Free Shipping', sub: product.shippingDays },
                    { icon: RotateCcw, label: 'Free Returns', sub: '30 days' },
                    { icon: Shield, label: 'Warranty', sub: product.warranty },
                  ].map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="text-center">
                      <Icon size={16} className="text-gold mx-auto mb-1.5" strokeWidth={1.5} />
                      <p className="font-sans text-[0.6rem] text-ivory font-medium">{label}</p>
                      <p className="font-sans text-[0.55rem] text-silver/40">{sub}</p>
                    </div>
                  ))}
                </div>

                {/* Product specs */}
                <div className="space-y-0">
                  {[
                    { label: 'Materials', value: product.materials.join(', ') },
                    product.dimensions && { label: 'Dimensions', value: product.dimensions },
                    product.weight && { label: 'Weight', value: product.weight },
                    { label: 'Finish', value: product.finish },
                    product.stoneType && { label: 'Stones', value: product.stoneType },
                    { label: 'Packaging', value: product.packaging },
                  ].filter(Boolean).map((spec) => {
                    const s = spec as { label: string; value: string }
                    return (
                      <div key={s.label} className="flex gap-4 py-3 border-b border-white/5">
                        <span className="font-sans text-[0.6rem] text-ivory/30 tracking-wide uppercase w-28 flex-shrink-0">{s.label}</span>
                        <span className="font-sans text-xs text-ivory/70 leading-relaxed">{s.value}</span>
                      </div>
                    )
                  })}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Description accordion */}
        <div className="border-t border-white/5 bg-charcoal py-16">
          <div className="container-luxury max-w-reading mx-auto">
            <AnimatedSection>
              <p className="label-brand text-ivory/30 mb-6">About This Piece</p>
              <p className="font-sans text-base text-ivory/70 leading-relaxed mb-6">
                {product.longDescription ?? product.description}
              </p>
              {product.careInstructions && (
                <>
                  <p className="label-brand text-ivory/30 mt-8 mb-3">Care Instructions</p>
                  <p className="font-sans text-sm text-silver/50 leading-relaxed">
                    {product.careInstructions}
                  </p>
                </>
              )}
            </AnimatedSection>
          </div>
        </div>
      </div>
    </>
  )
}
