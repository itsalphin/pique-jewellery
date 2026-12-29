'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import type { Product } from '@/lib/types'

export default function ProductPageClient({ product }: { product: Product }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeImage = product.images[activeIdx]

  return (
    <div className="grid grid-cols-12 gap-4">
      {/* Thumbnail strip */}
      <div className="col-span-2 flex flex-col gap-3">
        {product.images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActiveIdx(i)}
            type="button"
            aria-label={`View image ${i + 1}: ${img.alt}`}
            aria-current={i === activeIdx ? 'true' : undefined}
            className={`relative aspect-square overflow-hidden border-2 transition-all duration-300 ${
              i === activeIdx ? 'border-gold' : 'border-transparent hover:border-white/40'
            }`}
          >
            <img
              src={img.url}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="col-span-10 relative group">
        <div className="relative aspect-product overflow-hidden bg-ivory-warm">
          {/* Product image */}
          {activeImage && (
            <img
              src={activeImage.url}
              alt={activeImage.alt}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            />
          )}

          {/* Image type label */}
          {activeImage && (
            <div className="absolute top-4 left-4">
              <span className="glass-dark px-2 py-1 font-sans text-[0.5rem] text-ivory tracking-wide uppercase">
                {activeImage.type}
              </span>
            </div>
          )}

          {/* Zoom button */}
          <button
            type="button"
            className="absolute top-4 right-4 w-9 h-9 glass-dark flex items-center justify-center text-ivory hover:text-gold transition duration-300 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
            aria-label="Zoom image"
          >
            <ZoomIn aria-hidden="true" size={14} strokeWidth={1.5} />
          </button>
        </div>

        {/* Dot navigation */}
        <div className="flex items-center justify-center mt-2">
          {product.images.map((_, i) => (
            // The button is 24px, big enough to tap. The dot inside keeps its size.
            <button
              key={i}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Go to image ${i + 1} of ${product.images.length}`}
              aria-current={i === activeIdx ? 'true' : undefined}
              className="group/dot w-6 h-6 flex items-center justify-center"
            >
              <span
                className={`transition-all duration-300 ${
                  i === activeIdx ? 'w-5 h-1 bg-gold' : 'w-1.5 h-1.5 rounded-full bg-white/50 group-hover/dot:bg-white'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
