'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import Button from '@/components/ui/Button'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] },
  },
})

const lineDraw = {
  hidden: { scaleX: 0, originX: 'left' },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  // People who chose "reduce motion" on their device start with the video paused
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const video = videoRef.current
      if (video) {
        video.pause()
        video.currentTime = 4 // the film opens on black, so show a frame with the bracelet in it
      }
      setPlaying(false)
    }
  }, [])

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return
    if (playing) {
      video.pause()
    } else {
      void video.play()
    }
    setPlaying(!playing)
  }

  return (
    <section className="relative w-full min-h-[max(100vh,700px)] overflow-hidden bg-black flex flex-col justify-end">

      {/* Background atmosphere */}
      <div className="absolute inset-0">
        {/* Hero background video — seamless fade-to-black loop */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/Luxury_Bracelet_Seamless_Loop_FadeBlack.mp4" type="video/mp4" />
        </video>
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60" />
        {/* Extra shade behind the words, so they stay readable when bright gold passes under them */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/45 to-black/30 md:from-black/45 md:via-black/30 md:to-transparent" />
        {/* Gold atmospheric glow */}
        <div className="absolute top-[20%] right-[15%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[25%] left-[10%] w-[25vw] h-[25vw] max-w-[350px] max-h-[350px] rounded-full bg-gold/3 blur-[80px] pointer-events-none" />
        {/* Subtle noise grain for luxury feel */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Anything that moves for more than 5 seconds needs a way to stop it */}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className="absolute z-20 top-32 md:top-44 right-[clamp(1.5rem,5vw,6rem)] w-9 h-9 flex items-center justify-center bg-black/60 border border-white/40 text-ivory hover:border-gold hover:text-gold transition-colors duration-300"
      >
        {playing ? <Pause aria-hidden="true" size={14} strokeWidth={1.5} /> : <Play aria-hidden="true" size={14} strokeWidth={1.5} />}
      </button>

      {/* Vertical gold line — left accent */}
      <motion.div
        initial={{ scaleY: 0, originY: 'top' }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.02, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[clamp(1.5rem,5vw,6rem)] top-[20%] w-px h-[30%] bg-gradient-to-b from-transparent via-gold/50 to-transparent"
      />

      {/* Main content */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="relative z-10 container-luxury pt-44 md:pt-56 pb-20 md:pb-28"
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp(0.05)}
          className="label-brand text-gold-light mb-6"
        >
          Three Collections — Whisper · Chronicle · Odyssey
        </motion.p>

        {/* Gold rule */}
        <motion.div
          variants={lineDraw}
          className="h-px w-16 bg-gold/70 mb-10"
        />

        {/* Headline */}
        <motion.h1
          variants={fadeUp(0.12)}
          className="font-serif font-light text-display-xl text-ivory leading-[0.92] max-w-[850px] mb-6"
        >
          Every Piece<br />
          <em className="italic text-gold not-italic">Holds a</em>&nbsp;Story.
        </motion.h1>

        {/* Subline */}
        <motion.p
          variants={fadeUp(0.2)}
          className="font-sans text-ivory text-base md:text-lg max-w-sm leading-relaxed mb-12"
        >
          Luxury pickleball jewelry crafted around the moments
          that matter — intimate, milestone, and monumental.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp(0.28)}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <Button variant="gold" size="lg" href="/collections">
            Explore the Collections
          </Button>
          <Button variant="ghost" size="lg" href="/custom">
            Custom Order
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator. Hidden on wide screens, where it was printed on top of the numbers below. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="absolute bottom-8 right-[clamp(1.5rem,5vw,6rem)] flex lg:hidden flex-col items-center gap-2 pointer-events-none"
      >
        <span aria-hidden="true" className="label-brand text-gold/80 rotate-90 origin-center tracking-[0.4em] text-[0.5rem]">Scroll</span>
        <motion.div
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: 1, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent"
        />
      </motion.div>

      {/* Stats row — overlaid at bottom right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="absolute bottom-16 right-[clamp(1.5rem,5vw,6rem)] hidden lg:flex flex-col items-end gap-4"
      >
        {[
          { num: '18k', label: 'Solid Gold' },
          { num: '50', label: 'Pieces Only' },
          { num: '100%', label: 'Custom' },
        ].map(({ num, label }) => (
          <div key={label} className="text-right">
            <p className="font-serif text-2xl text-ivory">{num}</p>
            <p className="label-brand text-ivory/80 text-[0.55rem]">{label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
