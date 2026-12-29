import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navigation/Navbar'
import Footer from '@/components/layout/Footer'
import CookieConsent from '@/components/ui/CookieConsent'
import MotionProvider from '@/components/ui/MotionProvider'
import { organizationJsonLd } from '@/lib/seo'
import { WishlistProvider } from '@/contexts/WishlistContext'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pique-jewelry.com'),
  title: {
    default: 'PIQUÉ — Luxury Pickleball Jewelry',
    template: '%s | PIQUÉ',
  },
  description:
    'PIQUÉ creates luxury collectible pickleball jewelry for athletes, collectors, and status-driven buyers. Crafted in 18k gold with diamonds. Custom and limited editions.',
  keywords: [
    'luxury pickleball jewelry',
    'pickleball pendant',
    'pickleball bracelet',
    'sports jewelry',
    'custom pickleball jewelry',
    'gold pickleball',
    'pickleball gift',
    'championship jewelry',
    'collectible sports jewelry',
  ],
  authors: [{ name: 'PIQUÉ' }],
  openGraph: {
    type: 'website',
    siteName: 'PIQUÉ',
    title: 'PIQUÉ — Luxury Pickleball Jewelry',
    description: 'Timeless luxury for the modern game. Collectible pickleball jewelry in 18k gold.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PIQUÉ — Luxury Pickleball Jewelry',
    description: 'Timeless luxury for the modern game.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0A',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-gold focus:text-black focus:px-4 focus:py-2 focus:font-sans focus:text-sm">
          Skip to main content
        </a>
        <WishlistProvider>
          <MotionProvider>
            <GoogleAnalytics />
            {/* First on the page, so Tab reaches the cookie choices before anything they cover */}
            <CookieConsent />
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </WishlistProvider>
      </body>
    </html>
  )
}
