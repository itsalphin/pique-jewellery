'use client'

import Link from 'next/link'
import { Package, Truck, CheckCircle, Clock, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

type OrderStatus = 'ordered' | 'processing' | 'shipped' | 'delivered'

interface OrderItem {
  name: string
  metal: string
  price: number
  image: string
}

interface Order {
  id: string
  orderNumber: string
  date: string
  status: OrderStatus
  total: number
  paymentStatus: 'paid' | 'pending' | 'refunded'
  trackingNumber?: string
  items: OrderItem[]
}

const STATUS_STEPS: { key: OrderStatus; label: string; icon: typeof Clock }[] = [
  { key: 'ordered', label: 'Ordered', icon: Clock },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
]

// Demo orders
const demoOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'PIQ-2025-0042',
    date: '2025-03-08',
    status: 'shipped',
    total: 5600,
    paymentStatus: 'paid',
    trackingNumber: '1Z999AA10123456784',
    items: [
      { name: 'Victory Pendant', metal: '18k Yellow Gold', price: 2800, image: 'https://images.unsplash.com/photo-1597058604159-8d0c35b2cc68?w=200&h=250&fit=crop&q=80' },
      { name: 'Victory Pendant', metal: '18k White Gold', price: 2800, image: 'https://images.unsplash.com/photo-1597058604159-8d0c35b2cc68?w=200&h=250&fit=crop&q=80' },
    ],
  },
  {
    id: '2',
    orderNumber: 'PIQ-2025-0037',
    date: '2025-02-22',
    status: 'delivered',
    total: 6500,
    paymentStatus: 'paid',
    items: [
      { name: 'Court Tennis Bracelet', metal: '18k White Gold', price: 6500, image: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=200&h=250&fit=crop&q=80' },
    ],
  },
]

function getStatusIndex(status: OrderStatus): number {
  return STATUS_STEPS.findIndex((s) => s.key === status)
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="pt-32 md:pt-40 pb-12 border-b border-white/5">
        <div className="container-luxury">
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-3">
              <Link href="/account" className="font-sans text-[0.6rem] text-ivory/30 tracking-wide hover:text-gold transition-colors">
                Account
              </Link>
              <span className="text-ivory/15">/</span>
              <span className="label-brand text-gold text-[0.6rem]">Orders</span>
            </div>
            <h1 className="font-serif text-display-lg text-ivory leading-tight">
              Order History
            </h1>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-luxury py-12 md:py-20">
        {demoOrders.length === 0 ? (
          <AnimatedSection className="text-center py-20">
            <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <Package size={28} className="text-ivory/20" strokeWidth={1} />
            </div>
            <p className="font-serif text-2xl text-ivory mb-3">No orders yet</p>
            <p className="font-sans text-sm text-ivory/30 mb-10">
              When you place an order, it will appear here.
            </p>
            <Button variant="gold" size="lg" href="/collections">
              Start Shopping <ArrowRight size={14} />
            </Button>
          </AnimatedSection>
        ) : (
          <div className="space-y-8">
            {demoOrders.map((order) => {
              const statusIdx = getStatusIndex(order.status)

              return (
                <div key={order.id} className="border border-white/5 bg-charcoal/20">
                  {/* Order header */}
                  <div className="p-6 border-b border-white/5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <p className="label-brand text-ivory/20 text-[0.5rem] mb-1">Order</p>
                        <p className="font-sans text-sm text-ivory font-medium">{order.orderNumber}</p>
                      </div>
                      <div>
                        <p className="label-brand text-ivory/20 text-[0.5rem] mb-1">Date</p>
                        <p className="font-sans text-sm text-ivory/50">
                          {new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <div>
                        <p className="label-brand text-ivory/20 text-[0.5rem] mb-1">Total</p>
                        <p className="font-sans text-sm text-ivory">${order.total.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="label-brand text-ivory/20 text-[0.5rem] mb-1">Payment</p>
                        <span className={`font-sans text-[0.6rem] px-2 py-0.5 rounded-full ${
                          order.paymentStatus === 'paid' ? 'bg-green-500/10 text-green-400' :
                          order.paymentStatus === 'refunded' ? 'bg-red-500/10 text-red-400' :
                          'bg-gold/10 text-gold'
                        }`}>
                          {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                        </span>
                      </div>
                    </div>
                    {order.trackingNumber && (
                      <p className="font-sans text-[0.6rem] text-ivory/20">
                        Tracking: <span className="text-gold/60">{order.trackingNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* Status progress */}
                  <div className="px-6 py-5 border-b border-white/5">
                    <div className="flex items-center justify-between max-w-md">
                      {STATUS_STEPS.map((step, i) => {
                        const isCompleted = i <= statusIdx
                        const isCurrent = i === statusIdx
                        const Icon = step.icon

                        return (
                          <div key={step.key} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                                isCompleted
                                  ? 'border-gold bg-gold/10'
                                  : 'border-white/10 bg-transparent'
                              }`}>
                                <Icon size={14} className={isCompleted ? 'text-gold' : 'text-ivory/20'} strokeWidth={1.5} />
                              </div>
                              <p className={`font-sans text-[0.5rem] mt-1.5 tracking-wide uppercase ${
                                isCurrent ? 'text-gold' : isCompleted ? 'text-ivory/40' : 'text-ivory/15'
                              }`}>
                                {step.label}
                              </p>
                            </div>
                            {i < STATUS_STEPS.length - 1 && (
                              <div className={`flex-1 h-px mx-2 mb-5 ${
                                i < statusIdx ? 'bg-gold/40' : 'bg-white/5'
                              }`} />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Items */}
                  <div className="p-6">
                    <div className="space-y-4">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex gap-4 items-center">
                          <div className="w-16 h-20 bg-charcoal overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-serif text-base text-ivory">{item.name}</p>
                            <p className="font-sans text-[0.65rem] text-ivory/30">{item.metal}</p>
                          </div>
                          <p className="font-sans text-sm text-ivory">${item.price.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
