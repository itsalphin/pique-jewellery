import { headers } from 'next/headers'

const ALLOWED_ORIGINS = [
  'https://pique-jewelry.com',
  'https://www.pique-jewelry.com',
  process.env.NEXT_PUBLIC_APP_URL,
  'http://localhost:3000',
].filter(Boolean) as string[]

/**
 * Verify the Origin header on mutating server actions.
 * Throws if the origin is not in the allow list.
 */
export async function verifyOrigin(): Promise<void> {
  const headersList = await headers()
  const origin = headersList.get('origin')
  const referer = headersList.get('referer')

  // In development, be lenient
  if (process.env.NODE_ENV === 'development') return

  if (!origin && !referer) {
    throw new Error('Missing origin header')
  }

  const requestOrigin = origin ?? new URL(referer!).origin

  if (!ALLOWED_ORIGINS.includes(requestOrigin)) {
    throw new Error(`Forbidden origin: ${requestOrigin}`)
  }
}

/**
 * Standard error response for API routes.
 */
export function forbiddenResponse(message = 'Forbidden') {
  return Response.json({ error: message }, { status: 403 })
}
