import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import DropsSection from '@/components/home/DropsSection'
import CollectionsGrid from '@/components/home/CollectionsGrid'
import BestSellers from '@/components/home/BestSellers'
import CraftsmanshipSection from '@/components/home/CraftsmanshipSection'
import Testimonials from '@/components/home/Testimonials'
import GiftSection from '@/components/home/GiftSection'
import EmailCapture from '@/components/home/EmailCapture'

export const metadata: Metadata = {
  title: 'PIQUÉ — Luxury Pickleball Jewelry',
  description:
    'A modern luxury jewelry brand for pickleball culture. Three story-driven collections — Whisper, Chronicle, Odyssey — in 18k gold, diamonds, and bespoke commissions.',
  openGraph: {
    title: 'PIQUÉ — Luxury Pickleball Jewelry',
    description: 'Every piece holds a story.',
  },
}

// Structured data for Google
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: 'PIQUÉ',
  description: 'Luxury pickleball jewelry brand. Three collections: Whisper, Chronicle, Odyssey. 18k gold, diamonds, fully custom.',
  url: 'https://pique-jewelry.com',
  priceRange: '$$$',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Credit Card, PayPal, Apple Pay',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Luxury Pickleball Jewelry Collections',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'First Light Pendant', price: '850', priceCurrency: 'USD' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Constellation Bracelet', price: '8500', priceCurrency: 'USD' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Turning Point Ring', price: '3400', priceCurrency: 'USD' } },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero — no top padding, full viewport */}
      <HeroSection />

      {/* Exclusive drops ecosystem */}
      <DropsSection />

      {/* Collections showcase */}
      <CollectionsGrid />

      {/* Featured / best seller products */}
      <BestSellers />

      {/* Craftsmanship story */}
      <CraftsmanshipSection />

      {/* Social proof */}
      <Testimonials />

      {/* Gift guide */}
      <GiftSection />

      {/* Email / SMS capture */}
      <EmailCapture />
    </>
  )
}
