/**
 * Email sending utility.
 * Uses Resend API. Configure RESEND_API_KEY in .env.
 * Falls back to console logging in development if not configured.
 */

interface SendEmailParams {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: SendEmailParams): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM ?? 'PIQUÉ <orders@pique-jewelry.com>'

  if (!apiKey) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEV EMAIL] To: ${to} | Subject: ${subject}`)
      return { success: true, id: 'dev-mock' }
    }
    return { success: false, error: 'RESEND_API_KEY not configured' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to, subject, html }),
    })

    if (!response.ok) {
      const error = await response.text()
      return { success: false, error }
    }

    const data = await response.json()
    return { success: true, id: data.id }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}
