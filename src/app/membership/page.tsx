import type { Metadata } from 'next'
import { Check, ArrowRight } from 'lucide-react'
import { membershipPlans } from '@/lib/data'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Membership',
  description: 'Join the PIQUÉ inner circle. Three membership tiers with exclusive drop access, collector privileges, and luxury services.',
}

const tierColors = {
  court:     { accent: '#C8C8C8', bg: 'from-[#1a1a1a]' },
  signature: { accent: '#C9A84C', bg: 'from-[#1a1a1a]' },
  legacy:    { accent: '#B8943A', bg: 'from-[#1a1a1a]' },
}

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <div className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] rounded-full bg-gold/10 blur-[120px] pointer-events-none" />

        <div className="container-luxury relative z-10 text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <p className="label-brand text-gold mb-5">Inner Circle</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-5">
              Collect with intention.<br />
              <em className="italic text-gold">Own the culture.</em>
            </h1>
            <p className="font-sans text-silver/75 text-base leading-relaxed max-w-lg mx-auto">
              PIQUÉ membership gives you first access to every drop, exclusive pieces
              no one else can buy, and luxury services worthy of the pieces you collect.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Plans */}
      <div className="container-luxury pb-24">
        <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {membershipPlans.map(plan => {
            const colors = tierColors[plan.tier]
            return (
              <StaggerItem key={plan.tier}>
                <div
                  id={plan.tier} // the menu links to /membership#court, #signature and #legacy
                  className={`relative flex flex-col h-full ${
                    plan.featured ? 'border-2 border-gold' : 'border border-white/10'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-black px-4 py-1">
                      <span className="label-brand text-[0.55rem]">Most Popular</span>
                    </div>
                  )}

                  {/* Header */}
                  <div className={`bg-gradient-to-br ${colors.bg} to-black p-7 pb-6`}>
                    <p className="label-brand text-[0.55rem] mb-3" style={{ color: colors.accent }}>
                      {plan.tier.toUpperCase()} TIER
                    </p>
                    <h2 className="font-serif text-3xl text-ivory mb-1">{plan.name}</h2>
                    <p className="font-sans text-xs text-silver/70 mb-6">{plan.tagline}</p>

                    <div>
                      <p className="font-serif text-4xl text-ivory">
                        ${plan.price.toLocaleString()}
                        <span className="font-sans text-sm text-silver/70 ml-1"><span aria-hidden="true">/yr</span><span className="sr-only">a year</span></span>
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="flex-1 bg-charcoal p-7">
                    <h3 className="label-brand text-ivory/55 text-[0.55rem] mb-4">What&apos;s Included</h3>
                    <ul className="space-y-3.5 mb-8">
                      {plan.benefits.map(b => (
                        <li key={b.title} className="flex items-start gap-3">
                          <Check aria-hidden="true" size={12} className="flex-shrink-0 mt-0.5" style={{ color: colors.accent }} />
                          <div>
                            <p className="font-sans text-xs text-ivory/80 font-medium">{b.title}</p>
                            <p className="font-sans text-[0.6rem] text-silver/70 mt-0.5 leading-relaxed">{b.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant={plan.featured ? 'gold' : 'ghost'}
                      size="md"
                      fullWidth
                      href={`/membership/join/${plan.tier}`}
                    >
                      Join {plan.name}
                      <ArrowRight aria-hidden="true" size={12} />
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Comparison note */}
        <AnimatedSection delay={0.3} className="mt-12 text-center">
          <p className="font-sans text-xs text-ivory/55 mb-3">
            Annual membership. Cancel anytime. No partial refunds on used drop access.
          </p>
        </AnimatedSection>
      </div>

      {/* How it works */}
      <div className="border-t border-white/10 py-20 md:py-28">
        <div className="container-luxury">
          <AnimatedSection className="text-center mb-16">
            <p className="label-brand text-gold mb-4">How it Works</p>
            <h2 className="font-serif text-display-sm text-ivory">
              Three steps to collector status.
            </h2>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { num: '01', title: 'Join your tier', body: 'Select the membership that matches your collecting appetite. Upgrade anytime.' },
              { num: '02', title: 'Get early access', body: 'Before every drop goes live, you receive a private notification with your exclusive window.' },
              { num: '03', title: 'Build your collection', body: 'Members-only colorways, bespoke commissions, and legacy pieces — yours first, or yours only.' },
            ].map(({ num, title, body }) => (
              <StaggerItem key={num}>
                <div className="text-center">
                  <p className="font-serif text-6xl text-gold/60 mb-4">{num}</p>
                  <h3 className="font-serif text-xl text-ivory mb-3">{title}</h3>
                  <p className="font-sans text-sm text-silver/70 leading-relaxed">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Drop calendar preview */}
      <div className="bg-charcoal border-t border-white/10 py-20">
        <div className="container-luxury">
          <AnimatedSection className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="label-brand text-gold mb-3">Upcoming Drops</p>
              <h2 className="font-serif text-display-sm text-ivory mb-2">
                Mark your calendar.
              </h2>
              <p className="font-sans text-sm text-silver/70 max-w-sm leading-relaxed">
                Members see every drop 24–72 hours (depending on tier) before it opens to the public.
              </p>
            </div>
            <Button variant="gold" size="lg" href="/drops/calendar">
              View Drop Calendar
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
