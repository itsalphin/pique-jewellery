import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createCheckoutSession, type CheckoutItem } from '@/lib/stripe'
import { sanitizeText, sanitizePromoCode } from '@/lib/sanitize'

const checkoutSchema = z.object({
  items: z.array(
    z.object({
      name: z.string().min(1).max(200),
      description: z.string().max(500).default(''),
      price: z.number().positive(),
      quantity: z.number().int().positive().max(10),
      image: z.string().url().optional(),
    })
  ).min(1).max(20),
  promoCode: z.string().max(30).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = checkoutSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid checkout data', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { items, promoCode } = parsed.data

    // Sanitize inputs
    const sanitizedItems: CheckoutItem[] = items.map((item) => ({
      name: sanitizeText(item.name, 200),
      description: sanitizeText(item.description, 500),
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    }))

    const sanitizedPromo = promoCode ? sanitizePromoCode(promoCode) : undefined

    const url = await createCheckoutSession(sanitizedItems, sanitizedPromo)

    return NextResponse.json({ url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
