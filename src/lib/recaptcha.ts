/**
 * Server-side reCAPTCHA v3 token verification.
 */

interface RecaptchaResponse {
  success: boolean
  score: number
  action: string
  challenge_ts: string
  hostname: string
  'error-codes'?: string[]
}

export async function verifyRecaptcha(
  token: string,
  expectedAction?: string
): Promise<{ success: boolean; score: number }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY
  if (!secretKey) {
    // If reCAPTCHA is not configured, pass through in development
    if (process.env.NODE_ENV === 'development') {
      return { success: true, score: 1.0 }
    }
    throw new Error('RECAPTCHA_SECRET_KEY is not configured')
  }

  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret: secretKey,
      response: token,
    }),
  })

  const data = (await response.json()) as RecaptchaResponse

  if (!data.success) {
    return { success: false, score: 0 }
  }

  if (expectedAction && data.action !== expectedAction) {
    return { success: false, score: data.score }
  }

  // Reject scores below 0.5 (likely bot)
  if (data.score < 0.5) {
    return { success: false, score: data.score }
  }

  return { success: true, score: data.score }
}
