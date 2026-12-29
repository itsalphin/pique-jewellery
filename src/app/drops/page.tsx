'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Lock } from 'lucide-react'
import { motion } from 'framer-motion'
import { drops, products, formatPrice } from '@/lib/data'
import type { Drop } from '@/lib/types'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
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
    <div className="relative bg-black border border-white/10 overflow-hidden group">
      {/* Image area */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-black">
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
          {drop.isSoldOut && (
            <Badge label="sold-out" size="xs" />
          )}
          {drop.isUpcoming && (
            <Badge label="limited" size="xs" />
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <p className="label-brand text-gold/80 mb-2 text-[0.55rem]">
          {drop.isLive
            ? 'Available Now'
            : drop.isSoldOut
              ? 'Sold Out'
              : `Drops ${new Date(drop.launchDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
        </p>

        <h3 className="font-serif text-xl text-ivory mb-1">{drop.name}</h3>
        <p className="font-sans text-xs text-silver/70 mb-2">{drop.subtitle}</p>
        <p className="font-sans text-xs text-ivory/55 leading-relaxed mb-5">{drop.description}</p>

        {/* Countdown */}
        {drop.isUpcoming && (
          <div className="mb-6">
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
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="label-brand text-silver/70 text-[0.55rem]">Availability</span>
              <span className="label-brand text-gold text-[0.55rem]">{drop.piecesRemaining} of {drop.totalPieces} remaining</span>
            </div>
            <div className="h-px bg-black/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0, 0, 1] }}
                className="h-full bg-gold"
              />
            </div>
          </div>
        )}

        {/* Pieces info for upcoming */}
        {drop.isUpcoming && drop.totalPieces < 999 && (
          <div className="mb-6">
            <div className="flex justify-between items-center">
              <span className="label-brand text-silver/70 text-[0.55rem]">Edition Size</span>
              <span className="label-brand text-gold text-[0.55rem]">{drop.totalPieces} pieces</span>
            </div>
          </div>
        )}

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="font-serif text-lg text-ivory">
            {formatPrice(drop.price)}
          </span>
          {drop.isLive ? (
            <Button variant="gold" size="sm" href={dropHref(drop)}>
              Shop Now
            </Button>
          ) : drop.isSoldOut ? (
            <Button variant="outline" size="sm" disabled>
              Sold Out
            </Button>
          ) : (
            <Button variant="ghost" size="sm" href="/membership">
              {drop.memberOnly ? 'Join for Access' : 'Notify Me'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DropsPage() {
  const liveDrops = drops.filter(d => d.isLive && !d.isSoldOut)
  const upcomingDrops = drops.filter(d => d.isUpcoming)
  const pastDrops = drops.filter(d => d.isSoldOut)

  return (
    <div className="bg-black min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: '50vh' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-black to-black" />
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
          <div className="w-[80vw] max-w-[900px] aspect-square rounded-full border border-gold" />
        </div>

        <div className="container-luxury relative z-10 pt-32 md:pt-44 pb-20 text-center">
          <AnimatedSection>
            <p className="label-brand text-gold mb-6">Limited Releases</p>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-6">
              Exclusive<br />
              <em className="italic text-gold/80">Drops</em>
            </h1>
            <p className="font-sans text-sm text-silver/70 leading-relaxed max-w-lg mx-auto">
              Numbered editions. Announced once. Never repeated. Each drop is a moment in time
              — a chance to own a piece that will never be made again.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Live Drops */}
      {liveDrops.length > 0 && (
        <section className="bg-black py-16 md:py-24 border-t border-white/10">
          <div className="container-luxury">
            <AnimatedSection className="mb-12">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse [animation-iteration-count:2]" />
                <p className="label-brand text-gold text-[0.6rem]">Live Now</p>
              </div>
              <h2 className="font-serif text-display-sm text-ivory">Available Drops</h2>
            </AnimatedSection>

            <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveDrops.map(drop => (
                <StaggerItem key={drop.id}>
                  <DropCard drop={drop} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Upcoming Drops */}
      {upcomingDrops.length > 0 && (
        <section className="bg-charcoal py-16 md:py-24">
          <div className="container-luxury">
            <AnimatedSection className="mb-12">
              <p className="label-brand text-silver/70 text-[0.6rem] mb-2">Coming Soon</p>
              <h2 className="font-serif text-display-sm text-ivory">Upcoming Drops</h2>
            </AnimatedSection>

            <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingDrops.map(drop => (
                <StaggerItem key={drop.id}>
                  <DropCard drop={drop} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Past Drops */}
      {pastDrops.length > 0 && (
        <section className="bg-black py-16 md:py-24 border-t border-white/10">
          <div className="container-luxury">
            <AnimatedSection className="mb-12">
              <p className="label-brand text-ivory/55 text-[0.6rem] mb-2">Archive</p>
              <h2 className="font-serif text-display-sm text-ivory/70">Past Drops</h2>
            </AnimatedSection>

            <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastDrops.map(drop => (
                <StaggerItem key={drop.id}>
                  <DropCard drop={drop} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Membership CTA */}
      <section className="bg-charcoal py-24 md:py-32 border-t border-white/10">
        <div className="container-luxury text-center">
          <AnimatedSection>
            <p className="label-brand text-gold mb-4">Never Miss a Drop</p>
            <h2 className="font-serif text-display-md text-ivory leading-tight mb-6">
              Join the<br />
              <em className="italic text-gold/80">Inner Circle</em>
            </h2>
            <p className="font-sans text-sm text-silver/70 leading-relaxed max-w-md mx-auto mb-10">
              Members get early access to every drop — from 24 hours to first-in-line priority.
              Some drops are exclusively reserved for Legacy members.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="gold" size="lg" href="/membership">
                Explore Membership
              </Button>
              <Button variant="ghost" size="lg" href="/drops/calendar">
                Drop Calendar
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
