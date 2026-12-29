import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Shield, Truck, RotateCcw, Star } from 'lucide-react'
import { getProductBySlug, products, formatPrice } from '@/lib/data'
import { breadcrumbJsonLd } from '@/lib/seo'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import OptionGroup from '@/components/ui/OptionGroup'
import ShareButton from '@/components/ui/ShareButton'
import WishlistButton from '@/components/ui/WishlistButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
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
    title: product.metaTitle ? { absolute: product.metaTitle } : `${product.name} — ${product.subtitle ?? 'Luxury Jewelry'}`,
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
        <nav aria-label="Breadcrumb" className="border-b border-white/5 bg-black">
          <ol className="container-luxury py-4 flex flex-wrap items-center gap-2 font-sans text-[0.6rem] text-ivory/55 tracking-wide">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/collections" className="hover:text-gold transition-colors">Collections</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/collections/${product.collection}`} className="hover:text-gold transition-colors capitalize">{product.collection}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ivory/80">{product.name}</li>
          </ol>
        </nav>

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
                  className="label-brand text-gold/80 text-[0.6rem] hover:text-gold transition-colors block mb-2"
                >
                  {product.collection.toUpperCase()} COLLECTION
                </Link>

                {/* Name */}
                <h1 className="font-serif text-display-sm text-ivory leading-tight mb-1">
                  {product.name}
                </h1>
                {product.subtitle && (
                  <p className="font-sans text-sm text-silver/70 mb-5">{product.subtitle}</p>
                )}

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star aria-hidden="true" key={i} size={11} fill="#C9A84C" className="text-gold" />
                    ))}
                  </div>
                  <span className="font-sans text-xs text-silver/70">5.0 (12 reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <p className="font-serif text-3xl text-ivory mb-1">
                    {product.priceRange
                      ? `From ${formatPrice(product.priceRange.min)}`
                      : formatPrice(product.variants[0]?.price ?? product.price)}
                  </p>
                  <p className="font-sans text-xs text-ivory/55">
                    Free shipping · {product.shippingDays}
                  </p>
                </div>

                {/* Variant selector */}
                {product.variants.length > 1 && (
                  <OptionGroup
                    label="Metal"
                    options={product.variants.map(v => ({ id: v.id, label: v.name, disabled: !v.inStock }))}
                    defaultSelected={product.variants[0].id}
                  />
                )}

                {/* Custom options */}
                {product.isCustomizable && product.customOptions?.map(opt => (
                  opt.type === 'engraving' ? (
                    <div key={opt.id} className="mb-6">
                      <label htmlFor={opt.id} className="label-brand text-silver/75 text-[0.6rem] mb-3 block">
                        {opt.label}
                        {opt.required && (
                          <>
                            <span className="text-gold" aria-hidden="true"> *</span>
                            <span className="sr-only"> (required)</span>
                          </>
                        )}
                      </label>
                      <input
                        id={opt.id}
                        type="text"
                        placeholder={opt.placeholder}
                        maxLength={opt.maxLength}
                        required={opt.required}
                        aria-describedby={opt.maxLength ? `${opt.id}-limit` : undefined}
                        className="input-luxury input-luxury-dark"
                      />
                      {opt.maxLength && (
                        <p id={`${opt.id}-limit`} className="font-sans text-[0.6rem] text-silver/70 mt-2">
                          Up to {opt.maxLength} {opt.maxLength === 1 ? 'character' : 'characters'}
                        </p>
                      )}
                    </div>
                  ) : opt.choices && (
                    <OptionGroup key={opt.id} label={opt.label} options={opt.choices} required={opt.required} />
                  )
                ))}

                {/* Add to cart */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  {/* A button, not a link to "#". It still has to be connected to the bag. */}
                  <Button variant="gold" size="lg" fullWidth>
                    Add to Cart
                  </Button>
                  <WishlistButton productId={product.id} productName={product.name} variant="box" />
                  <ShareButton title={product.name} />
                </div>

                {/* Gift option */}
                <div className="border border-gold/20 bg-gold/5 px-4 py-3 flex items-center gap-3 mb-8">
                  <span className="text-gold text-lg" aria-hidden="true">🎁</span>
                  <div>
                    <p className="font-sans text-xs text-ivory font-medium">Send as a gift</p>
                    <p className="font-sans text-[0.6rem] text-silver/70">Add gifting at checkout</p>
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
                      <Icon aria-hidden="true" size={16} className="text-gold mx-auto mb-1.5" strokeWidth={1.5} />
                      <p className="font-sans text-[0.6rem] text-ivory font-medium">{label}</p>
                      <p className="font-sans text-[0.55rem] text-silver/70">{sub}</p>
                    </div>
                  ))}
                </div>

                {/* Product specs */}
                <dl className="space-y-0">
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
                        <dt className="font-sans text-[0.6rem] text-ivory/55 tracking-wide uppercase w-28 flex-shrink-0">{s.label}</dt>
                        <dd className="font-sans text-xs text-ivory/80 leading-relaxed">{s.value}</dd>
                      </div>
                    )
                  })}
                </dl>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Description accordion */}
        <div className="border-t border-white/5 bg-charcoal py-16">
          <div className="container-luxury max-w-reading mx-auto">
            <AnimatedSection>
              <h2 className="label-brand text-ivory/55 mb-6">About This Piece</h2>
              <p className="font-sans text-base text-ivory/80 leading-relaxed mb-6">
                {product.longDescription ?? product.description}
              </p>
              {product.careInstructions && (
                <>
                  <h2 className="label-brand text-ivory/55 mt-8 mb-3">Care Instructions</h2>
                  <p className="font-sans text-sm text-silver/75 leading-relaxed">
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
