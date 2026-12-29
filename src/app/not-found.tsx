import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'

export const metadata: Metadata = { title: 'Page Not Found' }

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-36">
      <div className="text-center max-w-lg">
        {/* Gold accent line */}
        <div className="w-12 h-px bg-gold/40 mx-auto mb-10" />

        {/* 404 */}
        <p aria-hidden="true" className="font-serif text-8xl md:text-9xl text-ivory/40 leading-none mb-4">404</p>

        <h1 className="font-serif text-display-sm text-ivory mb-3">
          Page not found
        </h1>

        <p className="font-sans text-sm text-ivory/55 leading-relaxed mb-10 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let us help you find what you need.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Button variant="gold" size="lg" href="/">
            Return Home <ArrowRight aria-hidden="true" size={14} />
          </Button>
          <Button variant="ghost" size="lg" href="/collections">
            Browse Collections
          </Button>
        </div>

        {/* Quick links */}
        <div className="border-t border-white/5 pt-8">
          <h2 className="label-brand text-ivory/55 text-[0.5rem] mb-4">Quick Links</h2>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: 'New Arrivals', href: '/collections/new' },
              { label: 'Custom Order', href: '/custom' },
              { label: 'Gifts', href: '/gifts' },
              { label: 'Membership', href: '/membership' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="font-sans text-xs text-ivory/55 hover:text-gold transition-colors duration-300"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
