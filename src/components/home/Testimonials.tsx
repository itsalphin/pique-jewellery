'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section className="bg-black py-24 md:py-32 overflow-hidden">
      <div className="container-luxury">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="label-brand text-ivory/55 mb-4">Social Proof</p>
          <h2 className="font-serif text-display-md text-ivory leading-tight">
            Worn by champions.
          </h2>
        </AnimatedSection>

        {/* Testimonial slider */}
        <div className="max-w-4xl mx-auto">
          <div aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0, 0, 1] }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-8">
                  <span className="sr-only">Rated {t.rating} out of 5</span>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star aria-hidden="true" key={i} size={14} fill="#C9A84C" className="text-gold" />
                  ))}
                </div>

                {/* Opening quote mark */}
                <p aria-hidden="true" className="font-serif text-7xl text-gold/20 leading-none mb-2 select-none">&ldquo;</p>

                {/* Quote */}
                <blockquote className="font-serif text-display-sm text-ivory leading-snug max-w-3xl mx-auto mb-10 italic">
                  {t.quote}
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center gap-3">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-charcoal to-black border border-white/10 flex items-center justify-center">
                    <span className="font-serif text-xl text-ivory/60">
                      {t.author.charAt(0)}
                    </span>
                  </div>

                  <div>
                    <p className="font-serif text-lg text-ivory">{t.author}</p>
                    <p className="font-sans text-xs text-ivory/60 mt-0.5">{t.title}</p>
                    {t.productName && (
                      <p className="label-brand text-gold text-[0.55rem] mt-1">
                        {t.productName}
                      </p>
                    )}
                  </div>

                  {t.verified && (
                    <span className="flex items-center gap-1.5 font-sans text-[0.6rem] text-ivory/55 tracking-wide">
                      <span className="w-3 h-3 rounded-full bg-gold/30 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      </span>
                      Verified Purchase
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 border border-white/40 flex items-center justify-center hover:border-gold hover:text-gold transition-colors duration-300 text-ivory/80"
              aria-label="Previous testimonial"
            >
              <ChevronLeft aria-hidden="true" size={16} />
            </button>

            {/* Dots */}
            <div className="flex items-center">
              {testimonials.map((_, i) => (
                // The button is 24px, big enough to tap. The dot inside keeps its size.
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1} of ${testimonials.length}`}
                  aria-current={i === current ? 'true' : undefined}
                  className="group/dot w-6 h-6 flex items-center justify-center"
                >
                  <span
                    className={`transition-all duration-300 ${
                      i === current ? 'w-5 h-1 bg-gold' : 'w-1.5 h-1.5 rounded-full bg-white/50 group-hover/dot:bg-white'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="w-10 h-10 border border-white/40 flex items-center justify-center hover:border-gold hover:text-gold transition-colors duration-300 text-ivory/80"
              aria-label="Next testimonial"
            >
              <ChevronRight aria-hidden="true" size={16} />
            </button>
          </div>
        </div>

        {/* Trust row */}
        <AnimatedSection delay={0.3} className="mt-20 pt-16 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '500+', label: 'Pieces Sold' },
              { num: '4.98', label: 'Average Rating' },
              { num: '50+', label: 'Championship Pieces' },
              { num: '2yr', label: 'Craftsmanship Warranty' },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="font-serif text-3xl text-ivory mb-1">{num}</p>
                <p className="label-brand text-ivory/55 text-[0.6rem]">{label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
