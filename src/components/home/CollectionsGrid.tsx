'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { collections } from '@/lib/data'

const featured = collections.filter(c => c.featured)
const remaining = collections.filter(c => !c.featured)

function CollectionCard({
  collection,
  large = false,
}: {
  collection: (typeof collections)[number]
  large?: boolean
}) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={`group relative overflow-hidden block bg-charcoal ${large ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}
    >
      {/* Collection cover image */}
      <img
        src={collection.coverImage}
        alt={collection.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-luxury group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {collection.isLimited && (
          <p className="label-brand text-[0.55rem] mb-2" style={{ color: collection.colorAccent }}>
            Limited Edition{collection.pieceCount ? ` — ${collection.pieceCount} Pieces` : ''}
          </p>
        )}
        <h3 className={`font-serif text-ivory ${large ? 'text-3xl' : 'text-2xl'} mb-1 group-hover:text-gold transition-colors duration-500`}>
          {collection.name}
        </h3>
        <p className="font-sans text-xs text-ivory/50 mb-4 line-clamp-1">
          {collection.tagline}
        </p>
        <span className="flex items-center gap-2 font-sans text-[0.6rem] text-gold tracking-luxury uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore <ArrowRight size={10} />
        </span>
      </div>

      {/* Border hover */}
      <div
        className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderColor: `${collection.colorAccent}40` }}
      />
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
              Seven worlds.<br />
              One house.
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

        {/* Main grid */}
        <StaggerContainer staggerDelay={0.09} className="grid grid-cols-12 gap-4 md:gap-5">

          {/* Large featured — row 1 left */}
          {featured[0] && (
            <StaggerItem className="col-span-12 md:col-span-7">
              <CollectionCard collection={featured[0]} large />
            </StaggerItem>
          )}

          {/* Stacked right — row 1 */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-4 md:gap-5">
            {featured[1] && <CollectionCard collection={featured[1]} />}
            {featured[2] && <CollectionCard collection={featured[2]} />}
          </div>

          {/* Bottom row — remaining 3 */}
          {remaining.slice(0, 3).map((col) => (
            <StaggerItem key={col.id} className="col-span-12 sm:col-span-4">
              <CollectionCard collection={col} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
