'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown } from 'lucide-react'
import { getConsent, setConsent } from '@/lib/cookies'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [showPrefs, setShowPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const existing = getConsent()
    if (!existing) {
      // Small delay so it doesn't fight with page load animations
      const timer = setTimeout(() => setVisible(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptAll = () => {
    setConsent({ analytics: true, marketing: true })
    setVisible(false)
  }

  const rejectNonEssential = () => {
    setConsent({ analytics: false, marketing: false })
    setVisible(false)
  }

  const savePreferences = () => {
    setConsent({ analytics, marketing })
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[90] p-4 md:p-6"
        >
          <div className="max-w-3xl mx-auto bg-charcoal border border-white/10 p-6 md:p-8 shadow-luxury">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="font-serif text-lg text-ivory mb-2">We value your privacy</p>
                <p className="font-sans text-[0.7rem] text-ivory/30 leading-relaxed max-w-xl">
                  We use cookies to enhance your browsing experience, analyse site traffic, and personalise content.
                  You can choose which categories to allow below.
                </p>
              </div>
              <button
                onClick={rejectNonEssential}
                className="text-ivory/20 hover:text-ivory/50 transition-colors flex-shrink-0"
                aria-label="Dismiss cookie consent"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* Preferences panel */}
            <AnimatePresence>
              {showPrefs && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 py-4 border-t border-white/5">
                    {/* Essential — always on */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-sans text-xs text-ivory">Essential</p>
                        <p className="font-sans text-[0.6rem] text-ivory/20">Required for the site to function</p>
                      </div>
                      <div className="w-10 h-5 rounded-full bg-gold/40 relative">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-gold" />
                      </div>
                    </div>

                    {/* Analytics */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-sans text-xs text-ivory">Analytics</p>
                        <p className="font-sans text-[0.6rem] text-ivory/20">Help us understand how visitors use the site</p>
                      </div>
                      <button
                        onClick={() => setAnalytics(!analytics)}
                        className={`w-10 h-5 rounded-full relative transition-colors duration-200 ${
                          analytics ? 'bg-gold/40' : 'bg-white/10'
                        }`}
                        role="switch"
                        aria-checked={analytics}
                        aria-label="Toggle analytics cookies"
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200 ${
                            analytics ? 'right-0.5 bg-gold' : 'left-0.5 bg-ivory/30'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Marketing */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-sans text-xs text-ivory">Marketing</p>
                        <p className="font-sans text-[0.6rem] text-ivory/20">Personalised ads and retargeting</p>
                      </div>
                      <button
                        onClick={() => setMarketing(!marketing)}
                        className={`w-10 h-5 rounded-full relative transition-colors duration-200 ${
                          marketing ? 'bg-gold/40' : 'bg-white/10'
                        }`}
                        role="switch"
                        aria-checked={marketing}
                        aria-label="Toggle marketing cookies"
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200 ${
                            marketing ? 'right-0.5 bg-gold' : 'left-0.5 bg-ivory/30'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4">
              <button
                onClick={acceptAll}
                className="flex-1 bg-gold text-black font-sans text-[0.65rem] tracking-luxury uppercase py-3 px-6 hover:bg-gold-light transition-colors duration-300"
              >
                Accept All
              </button>
              <button
                onClick={rejectNonEssential}
                className="flex-1 border border-white/10 text-ivory/50 font-sans text-[0.65rem] tracking-luxury uppercase py-3 px-6 hover:border-white/30 hover:text-ivory transition-all duration-300"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={showPrefs ? savePreferences : () => setShowPrefs(true)}
                className="flex items-center justify-center gap-1.5 text-ivory/30 font-sans text-[0.6rem] tracking-wide uppercase py-3 px-4 hover:text-gold transition-colors duration-300"
              >
                {showPrefs ? 'Save Preferences' : (
                  <>Manage <ChevronDown size={10} /></>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
