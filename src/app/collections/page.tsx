import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { collections } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore PIQUÉ collections — Whisper, Chronicle, and Odyssey. Three worlds of luxury pickleball jewelry, each with its own story.',
}

const tierStyles: Record<string, {
  bgClass: string
  headingColor: string
  bodyColor: string
  labelColor: string
}> = {
  whisper: {
    bgClass: 'bg-whisper-light',
    headingColor: 'text-charcoal',
    bodyColor: 'text-charcoal/75',
    labelColor: 'text-whisper-text',
  },
  chronicle: {
    bgClass: 'bg-charcoal',
    headingColor: 'text-ivory',
    bodyColor: 'text-silver/75',
    labelColor: 'text-chronicle-text/80',
  },
  odyssey: {
    bgClass: 'bg-[#0A0E14]',
    headingColor: 'text-ivory',
    bodyColor: 'text-silver/75',
    labelColor: 'text-odyssey-light/80',
  },
}

export default function CollectionsPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Page header */}
      <div className="bg-charcoal pt-32 md:pt-40 pb-20 md:pb-24">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold mb-5">The Collections</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight max-w-2xl">
              Three worlds.<br />
              <em className="italic text-gold/80">One house of stories.</em>
            </h1>
            <p className="font-sans text-sm text-silver/70 mt-6 max-w-lg leading-relaxed">
              Every piece belongs to a narrative. Browse by the story that speaks to you —
              from the quiet intimacy of Whisper, through the milestones of Chronicle,
              to the monumental legacy of Odyssey.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Full-bleed collection sections */}
      <div>
        {collections.map((collection) => {
          const style = tierStyles[collection.tier] ?? tierStyles.chronicle
          const isWhisper = collection.tier === 'whisper'

          return (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group block focus-inside"
            >
              <div className={`${style.bgClass} relative overflow-hidden transition-colors duration-500`}>
                <div className="container-luxury py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  {/* Text content */}
                  <AnimatedSection>
                    <p className={`label-brand text-[0.5rem] mb-4 ${style.labelColor}`}>
                      {collection.mood.microCopy.browseLabel}
                    </p>

                    <h2 className={`font-serif text-display-md ${style.headingColor} mb-3 group-hover:tracking-wide transition-all duration-700`}>
                      {collection.name}
                    </h2>

                    <p className={`font-serif text-lg italic ${style.bodyColor} mb-4 leading-relaxed`}>
                      &ldquo;{collection.tagline}&rdquo;
                    </p>

                    <p className={`font-sans text-sm ${style.bodyColor} leading-relaxed mb-8 max-w-sm`}>
                      {collection.description}
                    </p>

                    <span className={`flex items-center gap-2 font-sans text-[0.65rem] tracking-luxury uppercase transition-all duration-300 ${
                      isWhisper ? 'text-whisper-text group-hover:text-charcoal' : 'text-gold group-hover:text-gold-light'
                    }`}>
                      {collection.mood.microCopy.cardCta}
                      <ArrowRight aria-hidden="true" size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </AnimatedSection>

                  {/* Image */}
                  <AnimatedSection delay={0.15} className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={collection.coverImage}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-luxury group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${
                      isWhisper ? 'from-whisper-light/30' : 'from-black/30'
                    } to-transparent`} />

                    {/* Floating accent */}
                    <div
                      className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ borderColor: `${collection.colorAccent}30` }}
                    />
                  </AnimatedSection>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="bg-charcoal py-20">
        <div className="container-luxury text-center">
          <AnimatedSection>
            <p className="label-brand text-gold mb-4">Can&apos;t find the right piece?</p>
            <h2 className="font-serif text-display-sm text-ivory mb-6">
              Commission a bespoke creation.
            </h2>
            <p className="font-sans text-silver/70 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
              Every collection starts as a single idea. Tell us yours.
            </p>
            <Link
              href="/custom/commission"
              className="inline-flex items-center gap-3 font-sans text-[0.65rem] text-gold tracking-luxury uppercase border border-white/10 px-8 py-4 hover:bg-gold hover:text-black transition-all duration-300"
            >
              Start a Commission
              <ArrowRight aria-hidden="true" size={12} />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
