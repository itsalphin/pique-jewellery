'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { collections } from '@/lib/data'
import type { Collection } from '@/lib/types'

const collectionStyles: Record<string, {
  bgClass: string
  textClass: string
  accentClass: string
  overlayGradient: string
}> = {
  whisper: {
    bgClass: 'bg-whisper-light',
    textClass: 'text-whisper-text',
    accentClass: 'text-whisper-muted',
    overlayGradient: 'from-whisper-light/95 via-whisper/40 to-transparent',
  },
  chronicle: {
    bgClass: 'bg-charcoal',
    textClass: 'text-chronicle-text',
    accentClass: 'text-chronicle-muted',
    overlayGradient: 'from-black/90 via-black/50 to-transparent',
  },
  odyssey: {
    bgClass: 'bg-[#0A0E14]',
    textClass: 'text-odyssey-light',
    accentClass: 'text-odyssey-muted',
    overlayGradient: 'from-[#0A0E14]/95 via-[#0A0E14]/50 to-transparent',
  },
}

function CollectionCard({ collection }: { collection: Collection }) {
  const style = collectionStyles[collection.tier] ?? collectionStyles.chronicle
  const isWhisper = collection.tier === 'whisper'
  const headingColor = isWhisper ? 'text-charcoal' : 'text-ivory'
  const bodyColor = isWhisper ? 'text-charcoal/50' : 'text-ivory/50'
  const labelColor = isWhisper ? 'text-whisper-text/60' : 'text-ivory/30'

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative block overflow-hidden"
    >
      <div className={`relative aspect-[3/4] md:aspect-[4/5] overflow-hidden ${style.bgClass}`}>
        {/* Cover image */}
        <img
          src={collection.coverImage}
          alt={collection.name}
          className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-all duration-[1200ms] ease-luxury group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t ${style.overlayGradient}`} />

        {/* Editorial content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
          {/* Collection tier label */}
          <p className={`label-brand text-[0.5rem] mb-3 ${labelColor}`}>
            {collection.mood.microCopy.browseLabel}
          </p>

          {/* Collection name */}
          <h3 className={`font-serif text-display-sm ${headingColor} mb-2 group-hover:tracking-wide transition-all duration-700`}>
            {collection.name}
          </h3>

          {/* Narrative tagline */}
          <p className={`font-serif text-base md:text-lg italic ${bodyColor} mb-4 leading-relaxed max-w-sm`}>
            &ldquo;{collection.tagline}&rdquo;
          </p>

          {/* Narrative description */}
          <p className={`font-sans text-xs ${bodyColor} leading-relaxed mb-6 max-w-xs line-clamp-2`}>
            {collection.narrativeTagline}
          </p>

          {/* CTA */}
          <span className={`flex items-center gap-2 font-sans text-[0.6rem] tracking-luxury uppercase ${style.textClass} opacity-60 group-hover:opacity-100 transition-opacity duration-500`}>
            {collection.mood.microCopy.cardCta}
            <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </div>

        {/* Border hover accent */}
        <div
          className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ borderColor: `${collection.colorAccent}40` }}
        />
      </div>
    </Link>
  )
}

export default function CollectionsGrid() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="container-luxury">
        {/* Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="label-brand text-black/40 mb-4">The Collections</p>
            <h2 className="font-serif text-display-md text-black leading-tight">
              Three worlds.<br />
              One story.
            </h2>
          </div>
          <Link
            href="/collections"
            className="group flex items-center gap-2 font-sans text-xs text-black/40 tracking-editorial uppercase hover:text-gold transition-colors duration-300"
          >
            View All Collections
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        {/* Three immersive collection cards */}
        <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {collections.map((collection) => (
            <StaggerItem key={collection.id}>
              <CollectionCard collection={collection} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
