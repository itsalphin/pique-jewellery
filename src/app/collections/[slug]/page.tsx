import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react'
import {
  getCollectionBySlug,
  getProductsByCollection,
  formatPrice,
  collections,
} from '@/lib/data'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import CollectionProductGrid from './CollectionProductGrid'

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
  const isWhisper = collection.tier === 'whisper'
  const isOdyssey = collection.tier === 'odyssey'

  // Dynamic styles based on collection tier
  const heroBg = isWhisper
    ? 'bg-whisper-light'
    : isOdyssey
    ? 'bg-[#0A0E14]'
    : 'bg-charcoal'

  const headingColor = isWhisper ? 'text-charcoal' : 'text-ivory'
  const bodyColor = isWhisper ? 'text-charcoal/50' : 'text-silver/40'
  const taglineColor = isWhisper ? 'text-whisper-text' : `text-[${collection.mood.palette.textAccent}]`
  const labelColor = isWhisper ? 'text-whisper-text/60' : 'text-gold'
  const cardBg = isWhisper ? 'bg-white' : 'bg-charcoal'

  return (
    <div className={`${isWhisper ? 'bg-whisper-light' : 'bg-black'} min-h-screen`}>
      {/* Hero banner */}
      <div className={`relative overflow-hidden ${heroBg}`} style={{ minHeight: '60vh' }}>
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{ background: collection.mood.palette.gradient }}
        />

        {/* Decorative ring */}
        <div className="absolute inset-0 flex items-center justify-end pr-[10%] opacity-10">
          <div
            className="w-[45vw] max-w-[600px] aspect-square rounded-full border-2 transition-transform duration-[1200ms]"
            style={{ borderColor: collection.colorAccent }}
          />
        </div>

        {/* Content overlay */}
        {!isWhisper && (
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        )}

        {/* Content */}
        <div className="container-luxury relative z-10 pt-32 md:pt-40 pb-20">
          {/* Breadcrumb */}
          <AnimatedSection className="flex items-center gap-2 mb-8">
            <Link
              href="/collections"
              className={`flex items-center gap-1.5 font-sans text-[0.6rem] ${bodyColor} tracking-wide hover:text-gold transition-colors duration-300`}
            >
              <ArrowLeft size={10} />
              Collections
            </Link>
            <span className={isWhisper ? 'text-charcoal/20' : 'text-ivory/20'}>/</span>
            <span className={`label-brand text-[0.6rem]`} style={{ color: collection.mood.palette.textAccent }}>
              {collection.name}
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            {/* Tier label */}
            <p className={`label-brand text-[0.5rem] mb-4`} style={{ color: collection.mood.palette.textAccent }}>
              {collection.mood.microCopy.browseLabel}
            </p>

            {/* Collection name */}
            <h1 className={`font-serif text-display-lg ${headingColor} leading-tight mb-4`}>
              {collection.name}
            </h1>

            {/* Narrative tagline */}
            <p className={`font-serif text-xl md:text-2xl italic mb-6 max-w-md`} style={{ color: `${collection.mood.palette.textAccent}99` }}>
              &ldquo;{collection.tagline}&rdquo;
            </p>

            {/* Editorial intro */}
            <p className={`font-sans text-sm ${bodyColor} leading-relaxed max-w-lg`}>
              {collection.editorialIntro}
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Product grid with filtering */}
      <CollectionProductGrid
        products={products}
        collection={collection}
      />

      {/* Collection navigation */}
      <div className={`${isWhisper ? 'bg-whisper border-t border-whisper-muted/20' : 'bg-charcoal border-t border-white/10'} py-12`}>
        <div className="container-luxury flex items-center justify-between">
          <Link href="/collections" className={`flex items-center gap-2 font-sans text-xs ${bodyColor} tracking-editorial uppercase hover:text-gold transition-colors group`}>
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
