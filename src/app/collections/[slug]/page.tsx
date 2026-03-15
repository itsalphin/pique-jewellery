import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Heart, SlidersHorizontal } from 'lucide-react'
import {
  getCollectionBySlug,
  getProductsByCollection,
  formatPrice,
  collections,
} from '@/lib/data'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return collections.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) return {}
  return {
    title: `${collection.name} Collection`,
    description: collection.description,
    openGraph: { title: `${collection.name} — PIQUÉ`, description: collection.tagline },
  }
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) notFound()

  const products = getProductsByCollection(slug)

  return (
    <div className="bg-black min-h-screen">
      {/* Hero banner */}
      <div
        className="relative overflow-hidden"
        style={{ minHeight: '55vh' }}
      >
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${collection.colorAccent}25 0%, #111111 45%, #0a0a0a 100%)`,
          }}
        />
        {/* Decorative ring */}
        <div className="absolute inset-0 flex items-center justify-end pr-[10%] opacity-10">
          <div className="w-[45vw] max-w-[600px] aspect-square rounded-full border-2" style={{ borderColor: collection.colorAccent }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        {/* Content */}
        <div className="container-luxury relative z-10 pt-32 md:pt-40 pb-20">
          {/* Breadcrumb */}
          <AnimatedSection className="flex items-center gap-2 mb-8">
            <Link
              href="/collections"
              className="flex items-center gap-1.5 font-sans text-[0.6rem] text-silver/40 tracking-wide hover:text-gold transition-colors duration-300"
            >
              <ArrowLeft size={10} />
              Collections
            </Link>
            <span className="text-ivory/20">/</span>
            <span className="label-brand text-gold text-[0.6rem]">{collection.name}</span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            {collection.isLimited && (
              <p className="label-brand text-[0.6rem] mb-4" style={{ color: collection.colorAccent }}>
                Limited Edition{collection.pieceCount ? ` — ${collection.pieceCount} Pieces` : ''}
              </p>
            )}
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-4">
              {collection.name}
            </h1>
            <p className="font-serif text-xl md:text-2xl text-ivory/60 italic mb-6 max-w-md">
              {collection.tagline}
            </p>
            <p className="font-sans text-sm text-silver/40 leading-relaxed max-w-lg">
              {collection.description}
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Toolbar */}
      <div className="border-b border-white/10 bg-black">
        <div className="container-luxury flex items-center justify-between h-14">
          <p className="font-sans text-xs text-silver/40">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 font-sans text-[0.65rem] text-silver/40 hover:text-ivory transition-colors">
              <SlidersHorizontal size={14} />
              Filter
            </button>
            <select className="font-sans text-[0.65rem] text-silver/40 bg-transparent border-none outline-none cursor-pointer tracking-wide">
              <option>Sort: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="container-luxury py-14 md:py-20">
        {products.length > 0 ? (
          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 md:gap-y-16">
            {products.map(product => (
              <StaggerItem key={product.id}>
                <div className="group relative">
                  {/* Image */}
                  <div className="relative aspect-product overflow-hidden bg-charcoal product-card mb-4">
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
                    <button className="absolute top-3 right-3 z-10 p-1.5 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart size={13} className="text-ivory" strokeWidth={1.5} />
                    </button>

                    {/* Quick view */}
                    <div className="quick-view z-10">
                      <Button variant="gold" size="sm" href={`/products/${product.slug}`}>
                        Quick View
                      </Button>
                    </div>
                  </div>

                  {/* Info */}
                  <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
                    <h3 className="font-serif text-lg text-ivory group-hover/link:text-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                    {product.subtitle && (
                      <p className="font-sans text-xs text-silver/40">{product.subtitle}</p>
                    )}
                    <p className="font-sans text-sm text-ivory pt-1">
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
            <p className="font-serif text-2xl text-silver/40 mb-4">Coming Soon</p>
            <p className="font-sans text-sm text-ivory/30 mb-8">
              This collection is being prepared. Join the list to be notified at launch.
            </p>
            <Button variant="outline" href="/membership">Notify Me</Button>
          </div>
        )}
      </div>

      {/* Collection navigation */}
      <div className="bg-charcoal border-t border-white/10 py-12">
        <div className="container-luxury flex items-center justify-between">
          <Link href="/collections" className="flex items-center gap-2 font-sans text-xs text-silver/40 tracking-editorial uppercase hover:text-gold transition-colors group">
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform duration-300" />
            All Collections
          </Link>
          <Link href="/custom" className="flex items-center gap-2 font-sans text-xs text-gold tracking-editorial uppercase hover:text-gold-light transition-colors group">
            Custom Order
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  )
}
