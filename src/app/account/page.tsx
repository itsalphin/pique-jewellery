'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

type View = 'login' | 'register'

export default function AccountPage() {
  const [view, setView] = useState<View>('login')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Hero */}
      <div className="pt-32 md:pt-40 pb-16 border-b border-white/5">
        <div className="container-luxury text-center">
          <AnimatedSection>
            <div className="w-16 h-16 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-8">
              <User aria-hidden="true" size={24} className="text-gold" strokeWidth={1} />
            </div>
            <h1 className="font-serif text-display-lg text-ivory leading-tight mb-3">
              {view === 'login' ? 'Welcome Back' : 'Join PIQUÉ'}
            </h1>
            <p className="font-sans text-sm text-silver/70 max-w-sm mx-auto">
              {view === 'login'
                ? 'Sign in to access your orders, wishlist, and membership benefits.'
                : 'Create an account for exclusive access to drops, early releases, and member pricing.'}
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Form area */}
      <div className="flex-1 flex items-start justify-center py-16 md:py-24">
        <div className="w-full max-w-md px-6">
          {/* Tab switcher */}
          <div role="group" aria-label="Sign in or create an account" className="flex border-b border-white/10 mb-10">
            {(['login', 'register'] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`flex-1 pb-4 font-sans text-[0.65rem] tracking-luxury uppercase transition-all duration-300 ${
                  view === v
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                {v === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {view === 'login' ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, ease: [0.25, 0, 0, 1] }}
                className="space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                {/* Email */}
                <div>
                  <label htmlFor="login-email" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">Email Address</label>
                  <div className="relative">
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 pr-10 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                    <Mail aria-hidden="true" size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/55" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="login-password" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">Password</label>
                  <div className="relative">
                    <input
                      id="login-password"
                      autoComplete="current-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 pr-10 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-ivory/60 hover:text-ivory transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff aria-hidden="true" size={14} strokeWidth={1.5} /> : <Eye aria-hidden="true" size={14} strokeWidth={1.5} />}
                    </button>
                  </div>
                </div>

                {/* Forgot */}
                <div className="flex justify-end">
                  <button type="button" className="font-sans text-[0.6rem] text-gold/80 hover:text-gold transition-colors">
                    Forgot password?
                  </button>
                </div>

                {/* Submit */}
                <Button type="submit" variant="gold" size="lg" className="w-full justify-center">
                  Sign In <ArrowRight aria-hidden="true" size={14} />
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1 h-px bg-white/5" />
                  <span className="font-sans text-[0.55rem] text-ivory/55 uppercase tracking-luxury">or</span>
                  <div className="flex-1 h-px bg-white/5" />
                </div>

                {/* Guest */}
                <Button variant="outline" size="lg" className="w-full justify-center" href="/collections">
                  Continue as Guest
                </Button>
              </motion.form>
            ) : (
              <motion.form
                key="register"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.25, 0, 0, 1] }}
                className="space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                {/* Name fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="register-first-name" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">First Name</label>
                    <input
                      id="register-first-name"
                      type="text"
                      autoComplete="given-name"
                      placeholder="First"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="register-last-name" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">Last Name</label>
                    <input
                      id="register-last-name"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Last"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="register-email" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">Email Address</label>
                  <div className="relative">
                    <input
                      id="register-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 pr-10 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                    <Mail aria-hidden="true" size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/55" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="register-password" className="label-brand text-ivory/55 text-[0.55rem] block mb-2">Password</label>
                  <div className="relative">
                    <input
                      id="register-password"
                      autoComplete="new-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Minimum 8 characters"
                      className="w-full bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-sm px-4 py-3.5 pr-10 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-ivory/60 hover:text-ivory transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff aria-hidden="true" size={14} strokeWidth={1.5} /> : <Eye aria-hidden="true" size={14} strokeWidth={1.5} />}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <p className="font-sans text-[0.6rem] text-ivory/55 leading-relaxed">
                  By creating an account, you agree to PIQUÉ&apos;s Terms of Service and Privacy Policy. You&apos;ll also receive early access to drops and exclusive member offers.
                </p>

                {/* Submit */}
                <Button type="submit" variant="gold" size="lg" className="w-full justify-center">
                  Create Account <ArrowRight aria-hidden="true" size={14} />
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Membership pitch */}
          <div className="mt-14 p-6 border border-gold/15 bg-gold/[0.03]">
            <p className="label-brand text-gold/80 text-[0.55rem] mb-2">PIQUÉ Membership</p>
            <h2 className="font-serif text-lg text-ivory mb-2">Unlock exclusive benefits</h2>
            <p className="font-sans text-[0.65rem] text-ivory/55 leading-relaxed mb-4">
              Members get early access to limited drops, complimentary engraving, priority custom orders, and invitations to private events.
            </p>
            <Button variant="ghost" size="sm" href="/membership">
              Learn More <ArrowRight aria-hidden="true" size={12} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
