'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section className="bg-black py-24 md:py-32 relative overflow-hidden">
      {/* Atmospheric gold glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] max-w-3xl rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="container-luxury relative z-10">
        <AnimatedSection className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0, 0, 1] }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-12 h-12 border border-gold/30 mb-8 mx-auto"
          >
            <span className="text-gold text-lg font-serif">P</span>
          </motion.div>

          <p className="label-brand text-gold mb-5">Inner Circle</p>

          <h2 className="font-serif text-display-md text-ivory leading-tight mb-4">
            First access.<br />
            <em className="italic text-gold">Always.</em>
          </h2>

          <p className="font-sans text-silver/75 text-base leading-relaxed mb-4 max-w-md mx-auto">
            Join the PIQUÉ inner circle for drop notifications, exclusive
            early access, and collector content — before anyone else.
          </p>

          {/* Perks */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              'Early drop access',
              'Collector exclusives',
              'New collection alerts',
              'Private events',
            ].map((perk) => (
              <span
                key={perk}
                className="flex items-center gap-1.5 font-sans text-[0.6rem] text-ivory/60 tracking-wide"
              >
                <span className="w-1 h-1 rounded-full bg-gold" />
                {perk}
              </span>
            ))}
          </div>

          {/* Form. The status line tells screen readers that it worked. */}
          <p role="status" className="sr-only">
            {submitted ? "You're in the circle. Watch your inbox for the next drop notification." : ''}
          </p>
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch gap-0 max-w-md mx-auto border border-white/40 focus-within:border-gold transition-colors duration-300"
              >
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="flex-1 min-w-0 bg-transparent px-5 py-4 font-sans text-sm text-ivory placeholder:text-ivory/55 outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-shrink-0 flex items-center gap-2 bg-gold text-black px-6 py-4 font-sans text-[0.65rem] tracking-luxury uppercase hover:bg-gold-light transition-colors duration-300 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      <span className="sr-only">Joining</span>
                    </>
                  ) : (
                    <>
                      Join <ArrowRight aria-hidden="true" size={12} />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0, 0, 1] }}
                className="max-w-md mx-auto border border-gold/30 bg-gold/5 px-8 py-6 flex items-center gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Check aria-hidden="true" size={14} className="text-gold" />
                </div>
                <div className="text-left">
                  <p className="font-serif text-lg text-ivory">You&apos;re in the circle.</p>
                  <p className="font-sans text-xs text-silver/70 mt-0.5">
                    Watch your inbox for the next drop notification.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="font-sans text-[0.6rem] text-ivory/55 mt-4 tracking-wide">
            We respect your privacy. No spam, only drops.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
