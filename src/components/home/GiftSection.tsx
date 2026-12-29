'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Gift, Package, Pen, Star } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

const giftFeatures = [
  {
    icon: Package,
    title: 'Ceremonial Packaging',
    description: 'Every gift arrives in our signature black lacquer box with suede interior and gold-ribbon.',
  },
  {
    icon: Pen,
    title: 'Handwritten Note',
    description: 'Add a personal message — hand-inscribed on branded ivory card stock.',
  },
  {
    icon: Star,
    title: 'Personalized Engraving',
    description: 'Names, dates, or milestones — add meaning that outlasts the occasion.',
  },
  {
    icon: Gift,
    title: 'Gift Concierge',
    description: 'Not sure what to choose? Our concierge will guide you to the perfect piece.',
  },
]

const giftGuide = [
  { range: 'Under $2,000', label: 'Signature Earrings & Pendants', href: '/gifts/under-2000' },
  { range: '$2,000 – $5,000', label: 'Victory Collection & Bracelets', href: '/gifts/2000-5000' },
  { range: '$5,000 – $10,000', label: 'Diamond Bracelets & Crown Pieces', href: '/gifts/5000-10000' },
  { range: '$10,000+', label: 'Legacy & Bespoke Commissions', href: '/gifts/luxury' },
]

export default function GiftSection() {
  return (
    <section className="bg-charcoal py-24 md:py-32">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — headline & guide */}
          <div>
            <AnimatedSection>
              <p className="label-brand text-gold mb-5">Luxury Gifting</p>
              <h2 className="font-serif text-display-md text-ivory leading-tight mb-4">
                The perfect trophy<br />
                <em className="italic text-gold">for someone worthy.</em>
              </h2>
              <p className="font-sans text-ivory/60 text-base leading-relaxed mb-12 max-w-md">
                From birthday milestones to championship celebrations, every PIQUÉ piece
                arrives gift-ready — no extra step required.
              </p>
            </AnimatedSection>

            {/* Price guide */}
            <StaggerContainer staggerDelay={0.08} delay={0.2} className="space-y-0">
              {giftGuide.map((tier, i) => (
                <StaggerItem key={tier.range}>
                  <Link
                    href={tier.href}
                    className="flex items-center justify-between py-5 border-b border-white/10 group"
                  >
                    <div>
                      <p className="label-brand text-gold/80 text-[0.55rem] mb-1">{tier.range}</p>
                      <p className="font-serif text-lg text-ivory group-hover:text-gold transition-colors duration-300">
                        {tier.label}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.3, ease: [0.25, 0, 0, 1] }}
                      aria-hidden="true"
                      className="text-ivory/55 group-hover:text-gold transition-colors duration-300"
                    >
                      →
                    </motion.div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <AnimatedSection delay={0.4} className="mt-10">
              <Button variant="gold" size="lg" href="/gifts">
                Explore Gift Guide
              </Button>
            </AnimatedSection>
          </div>

          {/* Right — features */}
          <div>
            <AnimatedSection delay={0.15} className="mb-10">
              {/* Visual — packaging preview */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-ivory-warm to-white mb-8">
                <img
                  src="https://images.unsplash.com/photo-1677466894051-010aa2b2c07b?w=800&h=600&fit=crop&q=80"
                  alt="Luxury jewelry packaging"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="label-brand text-gold text-[0.55rem]">Signature Gift Packaging</p>
                </div>
              </div>
            </AnimatedSection>

            <StaggerContainer staggerDelay={0.1} delay={0.2} className="grid grid-cols-2 gap-5">
              {giftFeatures.map(({ icon: Icon, title, description }) => (
                <StaggerItem key={title}>
                  <div className="group p-5 border border-white/5 hover:border-gold/30 transition-colors duration-500">
                    <Icon aria-hidden="true" size={18} className="text-gold mb-3" strokeWidth={1.5} />
                    <h3 className="font-serif text-base text-ivory mb-1.5">{title}</h3>
                    <p className="font-sans text-xs text-ivory/60 leading-relaxed">{description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
