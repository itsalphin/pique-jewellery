'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

type Step = 'category' | 'metal' | 'engraving' | 'review'

const categories = [
  { id: 'pendant', label: 'Pendant', description: 'Worn close to the heart', price: 'From $1,200' },
  { id: 'bracelet', label: 'Bracelet', description: 'Elegance at the wrist', price: 'From $2,400' },
  { id: 'ring', label: 'Ring', description: 'A statement on every hand', price: 'From $1,800' },
  { id: 'earrings', label: 'Earrings', description: 'Subtle or bold, your choice', price: 'From $900' },
]

const metals = [
  { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C', modifier: 0 },
  { id: 'white-gold', label: '18k White Gold', color: '#D0D0D0', modifier: 300 },
  { id: 'rose-gold', label: '18k Rose Gold', color: '#C9785A', modifier: 150 },
  { id: 'black-gold', label: 'Black Rhodium', color: '#1A1A1A', modifier: 200 },
]

const steps: { id: Step; label: string }[] = [
  { id: 'category', label: 'Category' },
  { id: 'metal', label: 'Metal' },
  { id: 'engraving', label: 'Personalization' },
  { id: 'review', label: 'Review' },
]

export default function CustomPage() {
  const [step, setStep] = useState<Step>('category')
  const [selections, setSelections] = useState<Record<string, string>>({})
  const [engraving, setEngraving] = useState('')

  const currentStepIdx = steps.findIndex(s => s.id === step)
  const selectedCategory = categories.find(c => c.id === selections.category)
  const selectedMetal = metals.find(m => m.id === selections.metal)
  const basePrice = selectedCategory?.price.replace('From $', '').replace(',', '') ?? '0'
  const totalPrice = parseInt(basePrice || '0') + (selectedMetal?.modifier ?? 0)

  const canAdvance = () => {
    if (step === 'category') return !!selections.category
    if (step === 'metal') return !!selections.metal
    return true
  }

  const advance = () => {
    const idx = steps.findIndex(s => s.id === step)
    if (idx < steps.length - 1) setStep(steps[idx + 1].id)
  }

  const back = () => {
    const idx = steps.findIndex(s => s.id === step)
    if (idx > 0) setStep(steps[idx - 1].id)
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-black pt-24 md:pt-32 pb-16 border-b border-white/10">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold mb-4">Custom Order</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight max-w-xl">
              Crafted for you.<br />
              <em className="italic text-gold">Nobody else.</em>
            </h1>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-luxury py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left — builder */}
          <div className="lg:col-span-8">
            {/* Step indicator */}
            <div className="flex items-center gap-0 mb-12">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <button
                    onClick={() => i < currentStepIdx && setStep(s.id)}
                    className={`flex flex-col items-center group ${i <= currentStepIdx ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mb-1.5 transition-all duration-300 ${
                      i < currentStepIdx
                        ? 'border-gold bg-gold'
                        : i === currentStepIdx
                        ? 'border-gold bg-transparent'
                        : 'border-white/10 bg-transparent'
                    }`}>
                      {i < currentStepIdx
                        ? <Check size={12} className="text-ivory" />
                        : <span className={`font-sans text-[0.6rem] font-medium ${i === currentStepIdx ? 'text-gold' : 'text-ivory/30'}`}>{i + 1}</span>
                      }
                    </div>
                    <span className={`font-sans text-[0.55rem] tracking-wide uppercase ${i === currentStepIdx ? 'text-ivory' : 'text-ivory/30'}`}>
                      {s.label}
                    </span>
                  </button>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-3 mb-5 min-w-[2rem] transition-colors duration-500 ${i < currentStepIdx ? 'bg-gold' : 'bg-white/10'}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
              {step === 'category' && (
                <motion.div key="category" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}>
                  <p className="font-serif text-2xl text-ivory mb-2">What would you like?</p>
                  <p className="font-sans text-sm text-silver/40 mb-8">Choose the type of jewelry you want to commission.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelections(s => ({ ...s, category: cat.id }))}
                        className={`text-left p-5 border-2 transition-all duration-300 ${
                          selections.category === cat.id
                            ? 'border-gold bg-gold/5'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        {selections.category === cat.id && (
                          <div className="flex justify-end mb-2">
                            <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center">
                              <Check size={10} className="text-ivory" />
                            </div>
                          </div>
                        )}
                        <p className="font-serif text-xl text-ivory mb-1">{cat.label}</p>
                        <p className="font-sans text-xs text-silver/40 mb-3">{cat.description}</p>
                        <p className="label-brand text-gold text-[0.6rem]">{cat.price}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 'metal' && (
                <motion.div key="metal" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}>
                  <p className="font-serif text-2xl text-ivory mb-2">Choose your metal.</p>
                  <p className="font-sans text-sm text-silver/40 mb-8">All metals are at least 18k. The base price adjusts with your selection.</p>
                  <div className="space-y-3">
                    {metals.map(metal => (
                      <button
                        key={metal.id}
                        onClick={() => setSelections(s => ({ ...s, metal: metal.id }))}
                        className={`w-full flex items-center gap-5 p-5 border-2 transition-all duration-300 text-left ${
                          selections.metal === metal.id
                            ? 'border-gold bg-gold/5'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div
                          className="w-10 h-10 rounded-full border-2 border-white/10 flex-shrink-0"
                          style={{ background: `radial-gradient(circle at 35% 35%, ${metal.color}dd, ${metal.color}88)` }}
                        />
                        <div className="flex-1">
                          <p className="font-serif text-lg text-ivory">{metal.label}</p>
                          {metal.modifier > 0 && (
                            <p className="font-sans text-xs text-gold">+${metal.modifier}</p>
                          )}
                          {metal.modifier === 0 && (
                            <p className="font-sans text-xs text-ivory/30">Base price</p>
                          )}
                        </div>
                        {selections.metal === metal.id && (
                          <Check size={16} className="text-gold flex-shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 'engraving' && (
                <motion.div key="engraving" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}>
                  <p className="font-serif text-2xl text-ivory mb-2">Add your personal touch.</p>
                  <p className="font-sans text-sm text-silver/40 mb-8">Engraving is complimentary. Up to 25 characters — initials, a name, a date, a win.</p>
                  <div className="border border-white/10 p-6">
                    <label className="label-brand text-silver/40 text-[0.6rem] block mb-4">Engraving Text (optional)</label>
                    <input
                      type="text"
                      value={engraving}
                      onChange={e => setEngraving(e.target.value.slice(0, 25))}
                      placeholder="e.g. A.R. · 2025 · Champion"
                      className="input-luxury text-lg font-serif"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="font-sans text-[0.6rem] text-ivory/30">Italicized by hand on the reverse of the piece</p>
                      <p className="font-sans text-[0.6rem] text-silver/40">{engraving.length}/25</p>
                    </div>
                  </div>
                  <div className="mt-6 p-5 bg-gold/5 border border-gold/20">
                    <p className="font-sans text-xs text-ivory font-medium mb-1">Complimentary engraving included</p>
                    <p className="font-sans text-[0.65rem] text-silver/50 leading-relaxed">
                      All custom pieces include one engraving at no additional charge. Additional personalizations can be added at checkout.
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}>
                  <p className="font-serif text-2xl text-ivory mb-2">Your configuration.</p>
                  <p className="font-sans text-sm text-silver/40 mb-8">Review your selections before we proceed to the consultation.</p>

                  <div className="space-y-4 mb-8">
                    {[
                      { label: 'Piece Type', value: selectedCategory?.label },
                      { label: 'Metal', value: selectedMetal?.label },
                      { label: 'Engraving', value: engraving || 'None' },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex gap-6 py-4 border-b border-white/5">
                        <span className="font-sans text-[0.6rem] text-ivory/30 tracking-wide uppercase w-28 flex-shrink-0">{label}</span>
                        <span className="font-serif text-base text-ivory">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-charcoal p-6 flex items-center justify-between border border-gold/20">
                    <div>
                      <p className="label-brand text-silver/40 text-[0.55rem] mb-1">Estimated Starting Price</p>
                      <p className="font-serif text-3xl text-ivory">From ${(totalPrice || 1200).toLocaleString()}</p>
                    </div>
                    <Button variant="gold" size="lg" href="/custom/commission">
                      Request Consultation
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/5">
              {currentStepIdx > 0 ? (
                <button
                  onClick={back}
                  className="font-sans text-[0.65rem] text-silver/40 tracking-luxury uppercase hover:text-ivory transition-colors"
                >
                  ← Back
                </button>
              ) : <div />}

              {step !== 'review' && (
                <Button
                  variant={canAdvance() ? 'gold' : 'outline'}
                  size="md"
                  onClick={canAdvance() ? advance : undefined}
                  disabled={!canAdvance()}
                >
                  Continue <ChevronRight size={12} />
                </Button>
              )}
            </div>
          </div>

          {/* Right — summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-charcoal p-7 border border-white/10">
              <p className="label-brand text-gold/60 mb-5">Your Commission</p>

              {/* Visual preview */}
              <div className="aspect-square bg-black mb-6 flex items-center justify-center relative overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-black" />
                <div className="relative flex items-center justify-center w-full h-full">
                  <div
                    className="w-20 h-20 rounded-full border-2 flex items-center justify-center transition-all duration-500"
                    style={{ borderColor: selectedMetal?.color ?? '#C9A84C40' }}
                  >
                    <div
                      className="w-12 h-12 rounded-full"
                      style={{
                        background: selectedMetal
                          ? `radial-gradient(circle at 35% 35%, ${selectedMetal.color}aa, ${selectedMetal.color}44)`
                          : 'rgba(201,168,76,0.2)',
                      }}
                    />
                  </div>
                </div>
                <p className="absolute bottom-3 w-full text-center label-brand text-ivory/20 text-[0.5rem]">
                  {selectedCategory?.label ?? 'Select a piece type'}
                </p>
              </div>

              {/* Summary list */}
              <div className="space-y-3 mb-6">
                {[
                  { label: 'Type', value: selectedCategory?.label },
                  { label: 'Metal', value: selectedMetal?.label },
                  { label: 'Engraving', value: engraving || '—' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center">
                    <span className="label-brand text-ivory/30 text-[0.55rem]">{label}</span>
                    <span className="font-sans text-xs text-ivory/70">{value ?? '—'}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="label-brand text-ivory/30 text-[0.55rem]">Starting From</span>
                  <span className="font-serif text-xl text-ivory">
                    {selectedCategory ? `$${(totalPrice || 1200).toLocaleString()}` : '—'}
                  </span>
                </div>
              </div>

              {/* Process promise */}
              <div className="space-y-2">
                {['Made to order — 4–6 weeks', 'Paired with a senior jeweler', 'Delivered in luxury packaging'].map(p => (
                  <div key={p} className="flex items-center gap-2">
                    <Check size={10} className="text-gold flex-shrink-0" />
                    <span className="font-sans text-[0.6rem] text-silver/40">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
