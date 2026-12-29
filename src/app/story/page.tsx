import type { Metadata } from 'next'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'The story behind PIQUÉ — a luxury jewelry house built for pickleball culture. Craftsmanship, exclusivity, and timeless design.',
}

const milestones = [
  { year: '2022', event: 'Founded', detail: 'The brand begins with a single question: why doesn\'t pickleball have luxury jewelry?' },
  { year: '2023', event: 'First Collection', detail: 'The Court collection launches. Sixty pieces, sold in 48 hours.' },
  { year: '2024', event: 'Custom Program', detail: 'We open the bespoke commission program. The waiting list grows to 200 within the first week.' },
  { year: '2025', event: 'Victory Drop', detail: 'The inaugural limited drop series. Fifty numbered pieces. Each one a collectible statement.' },
]

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <div className="bg-black relative overflow-hidden pt-32 md:pt-44 pb-24 md:pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-black to-black" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-gold/8 blur-[100px] pointer-events-none" />

        <div className="container-luxury relative z-10 max-w-3xl">
          <AnimatedSection>
            <p className="label-brand text-gold mb-5">The House</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-6">
              Built for a culture<br />
              <em className="italic text-gold">finally ready for it.</em>
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* Opening narrative */}
      <div className="py-20 md:py-28">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection direction="left">
              <p className="font-serif text-display-sm text-ivory italic leading-tight mb-8">
                &ldquo;Pickleball has become the fastest growing sport in America. It needed jewelry worthy of that moment.&rdquo;
              </p>
              <div className="w-16 h-px bg-gold" />
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.15}>
              <div className="space-y-5">
                <p className="font-sans text-base text-ivory/80 leading-relaxed">
                  PIQUÉ was founded on a contradiction: one of the most vibrant sports cultures in modern America had no luxury jewelry house to call its own. Players were wearing fan merchandise. Champions had no collectible to mark their wins.
                </p>
                <p className="font-sans text-base text-ivory/80 leading-relaxed">
                  We changed that. Starting with a single collection and a strict commitment to quality, we built the first luxury jewelry brand explicitly designed for pickleball culture — and for the broader world of sport-inspired fine jewelry that will follow.
                </p>
                <p className="font-sans text-base text-ivory/80 leading-relaxed">
                  Every piece we create begins with a question: does this feel like a trophy? Like something you might pass down? If the answer is anything less than yes, we start over.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-black py-20 md:py-28">
        <div className="container-luxury">
          <AnimatedSection className="text-center mb-16">
            <p className="label-brand text-gold mb-4">What We Stand For</p>
            <h2 className="font-serif text-display-sm text-ivory">Our seven principles.</h2>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { word: 'Craftsmanship', body: 'Assembled by a single jeweler per piece, never on a production line.' },
              { word: 'Elegance', body: 'Every design decision asks: does this earn its place on a luxury jewelry table?' },
              { word: 'Exclusivity', body: 'Limited quantities are not a marketing trick. They are a commitment to rarity.' },
              { word: 'Modernity', body: 'We look forward, not back. Our aesthetic is contemporary, never nostalgic.' },
              { word: 'Personalization', body: 'The most meaningful pieces are the ones that carry your story, not ours.' },
              { word: 'Prestige', body: 'Status expressed through quality, not loudness. Understated authority.' },
              { word: 'Timelessness', body: 'Ten years from now, our pieces should still look exactly right.' },
            ].map(({ word, body }) => (
              <StaggerItem key={word}>
                <div className="border border-white/10 p-6 hover:border-gold/30 transition-colors duration-500 group">
                  <h3 className="font-serif text-xl text-gold mb-3 group-hover:text-gold-light transition-colors duration-300">{word}</h3>
                  <p className="font-sans text-xs text-silver/70 leading-relaxed">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-20 md:py-28">
        <div className="container-luxury max-w-2xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="label-brand text-ivory/55 mb-4">Milestones</p>
            <h2 className="font-serif text-display-sm text-ivory">A brief history.</h2>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-16 top-0 bottom-0 w-px bg-black/10" />

            <StaggerContainer staggerDelay={0.15} className="space-y-10">
              {milestones.map((m, i) => (
                <StaggerItem key={m.year}>
                  <div className="flex items-start gap-10">
                    <div className="relative flex-shrink-0 w-32 text-right">
                      <span className="font-serif text-xl text-gold">{m.year}</span>
                      {/* Dot on timeline */}
                      <div className="absolute right-[-1.55rem] top-2 w-3 h-3 rounded-full border-2 border-gold bg-black z-10" />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="font-serif text-xl text-ivory mb-2">{m.event}</h3>
                      <p className="font-sans text-sm text-silver/75 leading-relaxed">{m.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-black py-20">
        <div className="container-luxury text-center max-w-xl mx-auto">
          <AnimatedSection>
            <p className="label-brand text-gold mb-4">The Next Chapter</p>
            <h2 className="font-serif text-display-sm text-ivory mb-5">
              Your piece. Your story.
            </h2>
            <p className="font-sans text-silver/70 text-sm leading-relaxed mb-8">
              Everything we&apos;ve built leads to one place — a piece of jewelry that carries the weight of your game.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" href="/collections">
                Shop the Collection
              </Button>
              <Button variant="ghost" size="lg" href="/custom">
                Custom Order
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
