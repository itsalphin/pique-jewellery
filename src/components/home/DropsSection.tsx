'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Lock } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { drops, products, formatPrice } from '@/lib/data'
import type { Drop } from '@/lib/types'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

// A drop knows its product by id, but product pages use the slug
function dropHref(drop: Drop) {
  const product = products.find(p => p.id === drop.productIds[0])
  return product ? `/products/${product.slug}` : '/drops'
}

function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const target = new Date(targetDate).getTime()
    const calc = () => {
      const now = Date.now()
      const diff = target - now
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return timeLeft
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-serif text-2xl md:text-3xl text-ivory tabular-nums min-w-[2ch] text-center">
        {String(value).padStart(2, '0')}
      </span>
      <span className="label-brand text-ivory/55 text-[0.5rem] mt-1">{label}</span>
    </div>
  )
}

function DropCard({ drop }: { drop: Drop }) {
  const countdown = useCountdown(drop.launchDate)
  const sold = drop.totalPieces - drop.piecesRemaining
  const pct = (sold / drop.totalPieces) * 100

  return (
    <div className="relative bg-charcoal overflow-hidden group">
      {/* Image area */}
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory-warm img-hover-scale">
        <img
          src={drop.coverImage}
          alt={drop.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
        />
        <div className="card-overlay" />

        {/* Labels */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {drop.memberOnly && (
            <span className="flex items-center gap-1.5 bg-black/80 border border-gold/30 px-2.5 py-1.5">
              <Lock aria-hidden="true" size={8} className="text-gold" />
              <span className="label-brand text-gold text-[0.55rem]">Members Only</span>
            </span>
          )}
          {drop.isLive && !drop.isSoldOut && (
            <span className="flex items-center gap-1.5 bg-black/80 border border-gold/30 px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse [animation-iteration-count:2]" />
              <span className="label-brand text-gold text-[0.55rem]">Live Now</span>
            </span>
          )}
          {drop.isUpcoming && (
            <Badge label="limited" size="xs" />
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="label-brand text-gold/80 mb-2 text-[0.55rem]">
          {drop.isLive ? 'Available Now' : `Drops ${new Date(drop.launchDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
        </p>

        <h3 className="font-serif text-xl text-ivory mb-0.5">{drop.name}</h3>
        <p className="font-sans text-xs text-ivory/60 mb-4">{drop.subtitle}</p>

        {/* Countdown */}
        {drop.isUpcoming && (
          <div className="mb-5">
            <p className="label-brand text-ivory/55 text-[0.5rem] mb-3">Drops In</p>
            <div className="flex items-center gap-4" role="timer" aria-label="Countdown to drop">
              <CountdownUnit value={countdown.days} label="Days" />
              <span aria-hidden="true" className="text-ivory/55 font-serif text-xl mb-3">:</span>
              <CountdownUnit value={countdown.hours} label="Hrs" />
              <span aria-hidden="true" className="text-ivory/55 font-serif text-xl mb-3">:</span>
              <CountdownUnit value={countdown.minutes} label="Min" />
              <span aria-hidden="true" className="text-ivory/55 font-serif text-xl mb-3">:</span>
              <CountdownUnit value={countdown.seconds} label="Sec" />
            </div>
          </div>
        )}

        {/* Availability bar */}
        {drop.isLive && drop.totalPieces < 999 && (
          <div className="mb-5">
            <div className="flex justify-between items-center mb-2">
              <span className="label-brand text-ivory/60 text-[0.55rem]">Availability</span>
              <span className="label-brand text-gold text-[0.55rem]">{drop.piecesRemaining} remaining</span>
            </div>
            <div className="h-px bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0, 0, 1] }}
                className="h-full bg-gold"
              />
            </div>
          </div>
        )}

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg text-ivory">
            {formatPrice(drop.price)}
          </span>
          {drop.isLive ? (
            <Button variant="gold" size="sm" href={dropHref(drop)}>
              Shop
            </Button>
          ) : (
            <Button variant="outline" size="sm" href={`/membership`}>
              {drop.memberOnly ? 'Join' : 'Notify Me'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DropsSection() {
  return (
    <section className="bg-black py-24 md:py-32">
      <div className="container-luxury">
        {/* Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="label-brand text-gold mb-4">Exclusive Drops</p>
            <h2 className="font-serif text-display-md text-ivory leading-tight">
              Collected.<br />
              <em className="italic text-gold/80">Never Repeated.</em>
            </h2>
          </div>
          <Link
            href="/drops"
            className="flex items-center gap-2 font-sans text-xs text-ivory/60 tracking-editorial uppercase hover:text-gold transition-colors duration-300 group"
          >
            Full Drop Calendar
            <ArrowRight aria-hidden="true" size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </AnimatedSection>

        {/* Drop Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
          {drops.map((drop) => (
            <StaggerItem key={drop.id}>
              <DropCard drop={drop} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3} className="mt-16 text-center">
          <p className="font-sans text-xs text-ivory/55 tracking-editorial uppercase mb-6">
            Never miss a drop — join the inner circle
          </p>
          <Button variant="ghost" size="lg" href="/membership">
            Explore Membership
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
