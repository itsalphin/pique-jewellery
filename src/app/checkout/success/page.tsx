import Link from 'next/link'
import { CheckCircle, ArrowRight, Package } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <AnimatedSection className="text-center max-w-lg">
        <div className="w-20 h-20 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle size={32} className="text-gold" strokeWidth={1} />
        </div>

        <h1 className="font-serif text-display-sm text-ivory mb-3">
          Order Confirmed
        </h1>

        <p className="font-sans text-sm text-ivory/30 leading-relaxed mb-4 max-w-sm mx-auto">
          Thank you for your order. You&apos;ll receive a confirmation email shortly with your order details and tracking information.
        </p>

        <div className="border border-white/5 p-5 mb-10 bg-charcoal/30">
          <div className="flex items-center gap-3 justify-center">
            <Package size={16} className="text-gold/50" strokeWidth={1.5} />
            <p className="font-sans text-xs text-ivory/40">
              Expected delivery: 7–14 business days
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="gold" size="lg" href="/account/orders">
            View Orders <ArrowRight size={14} />
          </Button>
          <Button variant="ghost" size="lg" href="/collections">
            Continue Shopping
          </Button>
        </div>
      </AnimatedSection>
    </div>
  )
}
