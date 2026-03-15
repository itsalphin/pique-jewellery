'use client'

import Link from 'next/link'
import { Instagram, Youtube, ArrowRight } from 'lucide-react'

const footerLinks = {
  Collections: [
    { label: 'Victory', href: '/collections/victory' },
    { label: 'Noir', href: '/collections/noir' },
    { label: 'Crown', href: '/collections/crown' },
    { label: 'Signature', href: '/collections/signature' },
    { label: 'Legacy', href: '/collections/legacy' },
    { label: 'View All', href: '/collections' },
  ],
  Shop: [
    { label: 'Pendants', href: '/category/pendants' },
    { label: 'Bracelets', href: '/category/bracelets' },
    { label: 'Rings', href: '/category/rings' },
    { label: 'Earrings', href: '/category/earrings' },
    { label: 'Custom Order', href: '/custom' },
    { label: 'Gifts', href: '/gifts' },
  ],
  Service: [
    { label: 'Concierge', href: '/service/concierge' },
    { label: 'Bespoke Commission', href: '/custom/commission' },
    { label: 'Care & Repair', href: '/service/care' },
    { label: 'Shipping & Returns', href: '/service/shipping' },
    { label: 'Size Guide', href: '/service/sizing' },
    { label: 'FAQ', href: '/service/faq' },
  ],
  Company: [
    { label: 'Our Story', href: '/story' },
    { label: 'Membership', href: '/membership' },
    { label: 'Drop Calendar', href: '/drops/calendar' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-black text-ivory">
      {/* Main footer content */}
      <div className="container-luxury pt-20 pb-12">
        <div className="grid grid-cols-12 gap-10 md:gap-8">

          {/* Brand column */}
          <div className="col-span-12 md:col-span-3">
            <Link href="/" className="font-serif text-2xl tracking-brand text-ivory block mb-4">
              PIQUÉ
            </Link>
            <p className="font-sans text-sm text-silver/40 leading-relaxed mb-6 max-w-xs">
              Luxury pickleball jewelry. Crafted for collectors, athletes, and those who play for legacy.
            </p>

            {/* Tagline */}
            <p className="font-serif text-base italic text-gold/70 mb-8">
              &ldquo;Timeless luxury for the modern game.&rdquo;
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-silver/40 hover:border-gold hover:text-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={14} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-silver/40 hover:border-gold hover:text-gold transition-colors duration-300"
                aria-label="YouTube"
              >
                <Youtube size={14} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-silver/40 hover:border-gold hover:text-gold transition-colors duration-300"
                aria-label="TikTok"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.27a8.16 8.16 0 0 0 4.77 1.52V7.34a4.85 4.85 0 0 1-1-.65z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="col-span-6 md:col-span-2">
              <p className="label-brand text-ivory/25 mb-5">{heading}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-xs text-silver/50 hover:text-gold transition-colors duration-300 leading-relaxed"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter column */}
          <div className="col-span-12 md:col-span-3">
            <p className="label-brand text-ivory/25 mb-5">Drop Alerts</p>
            <p className="font-sans text-xs text-silver/50 leading-relaxed mb-4">
              Be first to know about limited drops and exclusive releases.
            </p>
            <form
              className="flex border border-white/10 focus-within:border-gold/40 transition-colors duration-300"
              onSubmit={e => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email"
                aria-label="Email for drop alerts"
                className="flex-1 bg-transparent px-3 py-2.5 font-sans text-xs text-ivory placeholder:text-ivory/30 outline-none"
              />
              <button
                type="submit"
                className="px-3 text-silver/40 hover:text-gold transition-colors duration-300"
                aria-label="Subscribe"
              >
                <ArrowRight size={14} />
              </button>
            </form>

            {/* Trust badges */}
            <div className="mt-8 space-y-2">
              {['Secure Checkout', 'Free Returns', '2-Year Warranty'].map(b => (
                <div key={b} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full border border-gold/30 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-gold" />
                  </span>
                  <span className="font-sans text-[0.6rem] text-silver/30 tracking-wide">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-luxury py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[0.6rem] text-silver/25 tracking-wide">
            © {new Date().getFullYear()} PIQUÉ. All rights reserved. Luxury pickleball jewelry.
          </p>

          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies', 'Accessibility'].map(link => (
              <Link
                key={link}
                href={`/legal/${link.toLowerCase()}`}
                className="font-sans text-[0.6rem] text-silver/25 hover:text-gold transition-colors duration-300 tracking-wide"
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Payment icons */}
          <div className="flex items-center gap-2">
            {['Visa', 'MC', 'Amex', 'PayPal', '⌘Pay'].map(p => (
              <span
                key={p}
                className="px-2 py-1 border border-white/8 font-sans text-[0.5rem] text-silver/25"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
