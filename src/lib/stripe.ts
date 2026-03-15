import Stripe from 'stripe'

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not configured')
  }
  return new Stripe(key, { apiVersion: '2026-02-25.clover' })
}

export interface CheckoutItem {
  name: string
  description: string
  price: number // in dollars
  quantity: number
  image?: string
}

export async function createCheckoutSession(
  items: CheckoutItem[],
  promoCode?: string
): Promise<string> {
  const stripe = getStripe()

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        description: item.description,
        images: item.image ? [item.image] : [],
      },
      unit_amount: Math.round(item.price * 100), // cents
    },
    quantity: item.quantity,
  }))

  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    mode: 'payment',
    line_items: lineItems,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/checkout/cancel`,
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'GB', 'AU'],
    },
    allow_promotion_codes: true,
    metadata: {
      source: 'pique-website',
    },
  }

  const session = await stripe.checkout.sessions.create(sessionParams)
  return session.url ?? ''
}

export async function getCheckoutSession(sessionId: string) {
  const stripe = getStripe()
  return stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['line_items'],
  })
}

export function constructWebhookEvent(
  body: string,
  signature: string
): Stripe.Event {
  const stripe = getStripe()
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!webhookSecret) {
    throw new Error('STRIPE_WEBHOOK_SECRET is not configured')
  }
  return stripe.webhooks.constructEvent(body, signature, webhookSecret)
}
