export type ConsentCategory = 'essential' | 'analytics' | 'marketing'

export interface CookieConsent {
  essential: true // always true
  analytics: boolean
  marketing: boolean
  timestamp: string
}

const CONSENT_KEY = 'pique_cookie_consent'

export function getConsent(): CookieConsent | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    return JSON.parse(raw) as CookieConsent
  } catch {
    return null
  }
}

export function setConsent(consent: Omit<CookieConsent, 'essential' | 'timestamp'>): void {
  const full: CookieConsent = {
    essential: true,
    analytics: consent.analytics,
    marketing: consent.marketing,
    timestamp: new Date().toISOString(),
  }
  localStorage.setItem(CONSENT_KEY, JSON.stringify(full))
  // Dispatch event so analytics components can react
  window.dispatchEvent(new CustomEvent('cookie-consent-update', { detail: full }))
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === 'essential') return true
  const consent = getConsent()
  if (!consent) return false
  return consent[category]
}

export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY)
}
