'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { hasConsent } from '@/lib/cookies'

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
    dataLayer: unknown[]
  }
}

export default function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false)
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  useEffect(() => {
    // Check consent on mount
    setAllowed(hasConsent('analytics'))

    // Listen for consent changes
    const handler = () => setAllowed(hasConsent('analytics'))
    window.addEventListener('cookie-consent-update', handler)
    return () => window.removeEventListener('cookie-consent-update', handler)
  }, [])

  if (!measurementId || !allowed) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  )
}

// Analytics event helpers
export function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && window.gtag && hasConsent('analytics')) {
    window.gtag('event', eventName, params)
  }
}

export function trackAddToCart(productName: string, price: number) {
  trackEvent('add_to_cart', { item_name: productName, value: price, currency: 'USD' })
}

export function trackBeginCheckout(value: number) {
  trackEvent('begin_checkout', { value, currency: 'USD' })
}

export function trackPurchase(transactionId: string, value: number) {
  trackEvent('purchase', { transaction_id: transactionId, value, currency: 'USD' })
}
