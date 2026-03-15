'use client'

import { useCallback, useEffect } from 'react'

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

/**
 * Hook to load reCAPTCHA v3 and execute tokens for form actions.
 * Returns an `execute` function that resolves with a token string.
 *
 * Usage:
 *   const executeRecaptcha = useRecaptcha()
 *   const token = await executeRecaptcha('login')
 */
export function useRecaptcha() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  useEffect(() => {
    if (!siteKey) return
    if (document.getElementById('recaptcha-script')) return

    const script = document.createElement('script')
    script.id = 'recaptcha-script'
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    script.async = true
    document.head.appendChild(script)
  }, [siteKey])

  const execute = useCallback(
    async (action: string): Promise<string | null> => {
      if (!siteKey) return null
      if (!window.grecaptcha) return null

      return new Promise((resolve) => {
        window.grecaptcha.ready(async () => {
          try {
            const token = await window.grecaptcha.execute(siteKey, { action })
            resolve(token)
          } catch {
            resolve(null)
          }
        })
      })
    },
    [siteKey]
  )

  return execute
}
