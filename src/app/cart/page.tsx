'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Minus, Plus, X, ArrowRight, ShoppingBag, Lock, Truck, RotateCcw } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface CartItem {
  id: string
  name: string
  subtitle: string
  metal: string
  price: number
  quantity: number
  image: string
}

const initialCart: CartItem[] = [
  {
    id: '1',
    name: 'Victory Pendant',
    subtitle: 'Championship Collection',
    metal: '18k Yellow Gold',
    price: 2400,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&h=500&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Court Bracelet',
    subtitle: 'Signature Collection',
    metal: '18k Rose Gold',
    price: 3200,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop&q=80',
  },
]

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialCart)

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const headingRef = useRef<HTMLHeadingElement>(null)
  const [message, setMessage] = useState('')

  // The button disappears with the item, so move focus to the heading and say what happened
  const removeItem = (id: string, name: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    setMessage(`${name} removed from your bag`)
    headingRef.current?.focus()
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0 // complimentary
  const total = subtotal + shipping

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="pt-32 md:pt-40 pb-12 border-b border-white/5">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold/80 text-[0.6rem] mb-3">Shopping Bag</p>
            <h1 ref={headingRef} tabIndex={-1} className="font-serif text-display-lg text-ivory leading-tight">
              Your Bag{' '}
              <span className="font-sans text-lg text-ivory/55">
                ({items.reduce((s, i) => s + i.quantity, 0)})
              </span>
            </h1>
            <p role="status" className="sr-only">{message}</p>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-luxury py-12 md:py-20">
        {items.length === 0 ? (
          /* Empty state */
          <AnimatedSection className="text-center py-20">
            <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag aria-hidden="true" size={28} className="text-ivory/55" strokeWidth={1} />
            </div>
            <h2 className="font-serif text-2xl text-ivory mb-3">Your bag is empty</h2>
            <p className="font-sans text-sm text-ivory/55 mb-10 max-w-sm mx-auto">
              Explore our collections and find a piece worthy of your legacy.
            </p>
            <Button variant="gold" size="lg" href="/collections">
              Browse Collections <ArrowRight aria-hidden="true" size={14} />
            </Button>
          </AnimatedSection>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left — items */}
            <div className="lg:col-span-7">
              {/* Column headers */}
              <div aria-hidden="true" className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-white/5">
                <span className="col-span-6 label-brand text-ivory/55 text-[0.5rem]">Item</span>
                <span className="col-span-2 label-brand text-ivory/55 text-[0.5rem] text-center">Quantity</span>
                <span className="col-span-3 label-brand text-ivory/55 text-[0.5rem] text-right">Price</span>
                <span className="col-span-1" />
              </div>

              <ul className="divide-y divide-white/5">
                {items.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    exit={{ opacity: 0, x: -20 }}
                    className="py-8 grid grid-cols-12 gap-4 items-center"
                  >
                    {/* Image + info */}
                    <div className="col-span-12 md:col-span-6 flex gap-5">
                      <Link href={`/products/${item.name.toLowerCase().replace(/ /g, '-')}`} className="flex-shrink-0">
                        <div className="w-24 h-28 bg-charcoal overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </Link>
                      <div className="flex flex-col justify-center">
                        <p className="label-brand text-ivory/55 text-[0.5rem] mb-1">{item.subtitle}</p>
                        <h2 className="font-serif text-lg text-ivory mb-1">{item.name}</h2>
                        <p className="font-sans text-[0.65rem] text-ivory/55">{item.metal}</p>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-5 md:col-span-2 flex items-center justify-center">
                      <div className="flex items-center border border-white/10">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-2 text-ivory/55 hover:text-ivory transition-colors"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus aria-hidden="true" size={12} />
                        </button>
                        <span className="w-8 text-center font-sans text-sm text-ivory" aria-live="polite" aria-atomic="true">
                          <span className="sr-only">Quantity </span>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-2 text-ivory/55 hover:text-ivory transition-colors"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus aria-hidden="true" size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-5 md:col-span-3 text-right">
                      <p className="font-serif text-lg text-ivory">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                      {item.quantity > 1 && (
                        <p className="font-sans text-[0.6rem] text-ivory/55">${item.price.toLocaleString()} each</p>
                      )}
                    </div>

                    {/* Remove */}
                    <div className="col-span-2 md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.name)}
                        className="p-2 text-ivory/55 hover:text-red-400 transition-colors"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <X aria-hidden="true" size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Continue shopping */}
              <div className="pt-6">
                <Link
                  href="/collections"
                  className="font-sans text-[0.65rem] text-ivory/55 tracking-luxury uppercase hover:text-gold transition-colors inline-flex items-center gap-2"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Right — summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-32">
                <div className="bg-charcoal border border-white/10 p-8">
                  <h2 className="label-brand text-gold/80 text-[0.55rem] mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="font-sans text-sm text-ivory/60">Subtotal</span>
                      <span className="font-sans text-sm text-ivory">${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-sans text-sm text-ivory/60">Shipping</span>
                      <span className="font-sans text-sm text-gold">Complimentary</span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-5 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-sm text-ivory/65">Total</span>
                      <span className="font-serif text-2xl text-ivory">${total.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button variant="gold" size="lg" className="w-full justify-center mb-4">
                    Proceed to Checkout <ArrowRight aria-hidden="true" size={14} />
                  </Button>

                  <div className="flex items-center justify-center gap-1.5 mb-6">
                    <Lock aria-hidden="true" size={10} className="text-ivory/55" />
                    <span className="font-sans text-[0.55rem] text-ivory/55">Secure checkout powered by Stripe</span>
                  </div>

                  {/* Promo code */}
                  <div className="border-t border-white/10 pt-5">
                    <label htmlFor="promo-code" className="label-brand text-ivory/55 text-[0.5rem] mb-3 block">Promo Code</label>
                    <div className="flex gap-2">
                      <input
                        id="promo-code"
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 min-w-0 bg-transparent border border-white/40 focus:border-gold text-ivory font-sans text-xs px-3 py-2.5 outline-none placeholder:text-ivory/55 transition-colors duration-300"
                      />
                      <button type="button" className="px-4 py-2.5 border border-white/20 font-sans text-[0.6rem] text-ivory/70 tracking-luxury uppercase hover:border-gold/40 hover:text-gold transition-all duration-300">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                  {[
                    { icon: Lock, label: 'Secure Payment' },
                    { icon: Truck, label: 'Free Shipping' },
                    { icon: RotateCcw, label: '30-Day Returns' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="text-center py-4 border border-white/5">
                      <Icon aria-hidden="true" size={16} className="text-gold/80 mx-auto mb-2" strokeWidth={1.5} />
                      <p className="font-sans text-[0.5rem] text-ivory/55 tracking-wide uppercase">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
