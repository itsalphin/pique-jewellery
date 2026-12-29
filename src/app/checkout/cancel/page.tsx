import type { Metadata } from 'next'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = { title: 'Checkout Cancelled' }

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <AnimatedSection className="text-center max-w-lg">
        <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag aria-hidden="true" size={28} className="text-ivory/55" strokeWidth={1} />
        </div>

        <h1 className="font-serif text-display-sm text-ivory mb-3">
          Checkout Cancelled
        </h1>

        <p className="font-sans text-sm text-ivory/55 leading-relaxed mb-10 max-w-sm mx-auto">
          Your order has not been placed. Your items are still in your bag — you can return to checkout whenever you&apos;re ready.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="gold" size="lg" href="/cart">
            Return to Bag <ArrowRight aria-hidden="true" size={14} />
          </Button>
          <Button variant="ghost" size="lg" href="/collections">
            Browse Collections
          </Button>
        </div>
      </AnimatedSection>
    </div>
  )
}
