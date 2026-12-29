'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

const steps = [
  {
    number: '01',
    title: 'Conception',
    description:
      'Every piece begins with a singular idea — the form, the weight, the meaning. Our designers work from hand sketches before any CAD is touched.',
  },
  {
    number: '02',
    title: 'Material Selection',
    description:
      'We source only the finest alloys and stones. 18k gold, VS-clarity diamonds, and black rhodium selected individually for each commission.',
  },
  {
    number: '03',
    title: 'Handcrafting',
    description:
      'Assembled by a single master jeweler per piece. No assembly line. Each surface finished by hand under 40× magnification.',
  },
  {
    number: '04',
    title: 'Certification',
    description:
      'Every piece is photographed, measured, and certified. A numbered certificate of authenticity is included with each collection piece.',
  },
]

export default function CraftsmanshipSection() {
  return (
    // The cards slide in from the side. Clipping stops them making the page wider than the screen.
    <section className="bg-black py-24 md:py-36 overflow-x-clip">
      <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left — visual side */}
        <AnimatedSection direction="left" className="relative">
          {/* Main large visual block */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1582043568223-338d62fc01fe?w=800&h=1000&fit=crop&q=80"
              alt="Jewelry craftsmanship"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0, 0, 1] }}
            viewport={{ once: true }}
            className="absolute -right-6 -bottom-6 bg-gold p-6 md:p-8 w-48 md:w-56"
          >
            <p className="font-serif text-3xl text-black mb-1">40×</p>
            <p className="label-brand text-black/80 text-[0.55rem]">Magnification used during hand-finishing</p>
          </motion.div>

          {/* Small accent card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0, 0, 1] }}
            viewport={{ once: true }}
            className="absolute -left-4 top-12 bg-black/80 backdrop-blur-sm border border-gold/20 p-4 w-36"
          >
            <p className="font-serif text-2xl text-ivory mb-0.5">18k</p>
            <p className="label-brand text-ivory/60 text-[0.5rem]">Minimum Gold Standard</p>
          </motion.div>
        </AnimatedSection>

        {/* Right — text side */}
        <div>
          <AnimatedSection delay={0.1}>
            <p className="label-brand text-gold mb-5">The Process</p>
            <h2 className="font-serif text-display-md text-ivory leading-tight mb-6">
              Built to outlast<br />
              <em className="italic">the&nbsp;sport itself.</em>
            </h2>
            <p className="font-sans text-ivory/65 text-base leading-relaxed mb-12 max-w-md">
              Each PIQUÉ piece is produced in strict limited quantities by a single master craftsman.
              No shortcuts. No compromise. Jewelry worthy of the achievements it commemorates.
            </p>
          </AnimatedSection>

          <StaggerContainer staggerDelay={0.1} delay={0.2} className="space-y-8 mb-12">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="flex gap-6 items-start group">
                  <span className="font-serif text-4xl text-gold/60 group-hover:text-gold/80 transition-colors duration-500 leading-none mt-1 flex-shrink-0 w-10">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-ivory mb-2">{step.title}</h3>
                    <p className="font-sans text-sm text-ivory/60 leading-relaxed">{step.description}</p>
                  </div>
                </div>
                <div className="h-px bg-white/5 mt-8" />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.5}>
            <Button variant="ghost" size="lg" href="/story">
              Our Full Story
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
