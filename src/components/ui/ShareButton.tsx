'use client'

import { useState } from 'react'
import { Share2 } from 'lucide-react'

export default function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState('')

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
      } else {
        await navigator.clipboard.writeText(url)
        setMessage('Link copied')
        setTimeout(() => setMessage(''), 4000)
      }
    } catch {
      // the shopper closed the share sheet
    }
  }

  return (
    <div className="relative flex-shrink-0">
      <button
        type="button"
        onClick={share}
        aria-label={`Share ${title}`}
        className="w-12 h-12 border border-white/40 text-ivory flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
      >
        <Share2 aria-hidden="true" size={18} strokeWidth={1.5} />
      </button>
      {/* role="status" makes screen readers say the message without moving focus */}
      <p role="status" className="absolute top-full right-0 mt-1.5 whitespace-nowrap font-sans text-[0.65rem] text-ivory/80">
        {message}
      </p>
    </div>
  )
}
