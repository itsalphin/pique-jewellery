import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { collections } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore all PIQUÉ collections — Victory, Noir, Crown, Signature, Legacy, Court, and Gold Edition. Luxury pickleball jewelry in 18k gold.',
}

export default function CollectionsPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Page header */}
      <div className="bg-charcoal pt-24 md:pt-32 pb-20 md:pb-24">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold mb-5">The House</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight max-w-2xl">
              Seven collections.<br />
              <em className="italic text-gold/80">One standard.</em>
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* Collections grid */}
      <div className="container-luxury py-16 md:py-24">
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((collection) => (
            <StaggerItem key={collection.id}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group block relative overflow-hidden"
              >
                {/* Image area */}
                <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                  <div
                    className="absolute inset-0 transition-transform duration-[1200ms] ease-luxury group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${collection.colorAccent}20 0%, #1a1a1a 50%, #111111 100%)`,
                    }}
                  />

                  {/* Decorative geometry */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-15">
                    <div
                      className="w-40 h-40 rounded-full border-2 transition-transform duration-[1200ms] ease-luxury group-hover:scale-110"
                      style={{ borderColor: collection.colorAccent }}
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                    {collection.isLimited && (
                      <p className="label-brand text-[0.55rem] mb-2" style={{ color: collection.colorAccent }}>
                        Limited Edition{collection.pieceCount ? ` — ${collection.pieceCount} Pieces` : ''}
                      </p>
                    )}
                    <h2 className="font-serif text-3xl text-ivory mb-1 group-hover:text-gold transition-colors duration-500">
                      {collection.name}
                    </h2>
                    <p className="font-sans text-sm text-silver/50 mb-5 line-clamp-2">
                      {collection.tagline}
                    </p>
                    <span className="flex items-center gap-2 font-sans text-[0.6rem] text-gold tracking-luxury uppercase">
                      Explore
                      <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>

                  {/* Border accent */}
                  <div
                    className="absolute inset-0 border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ borderColor: `${collection.colorAccent}40` }}
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Bottom CTA */}
      <div className="bg-charcoal py-20">
        <div className="container-luxury text-center">
          <AnimatedSection>
            <p className="label-brand text-gold mb-4">Can&apos;t find the right piece?</p>
            <h2 className="font-serif text-display-sm text-ivory mb-6">
              Commission a bespoke creation.
            </h2>
            <p className="font-sans text-silver/40 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
              Every collection starts as a single idea. Tell us yours.
            </p>
            <Link
              href="/custom/commission"
              className="inline-flex items-center gap-3 font-sans text-[0.65rem] text-gold tracking-luxury uppercase border border-white/10 px-8 py-4 hover:bg-gold hover:text-black transition-all duration-300"
            >
              Start a Commission
              <ArrowRight size={12} />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
