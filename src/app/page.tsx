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
    'A modern luxury jewelry brand for pickleball culture. Collectible 18k gold pieces, limited editions, and fully custom commissions.',
  openGraph: {
    title: 'PIQUÉ — Luxury Pickleball Jewelry',
    description: 'Timeless luxury for the modern game.',
  },
}

// Structured data for Google
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: 'PIQUÉ',
  description: 'Luxury pickleball jewelry brand. 18k gold, diamonds, fully custom.',
  url: 'https://pique-jewelry.com',
  priceRange: '$$$',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Credit Card, PayPal, Apple Pay',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Luxury Pickleball Jewelry Collections',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Victory Pendant', price: '2800', priceCurrency: 'USD' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Court Tennis Bracelet', price: '6500', priceCurrency: 'USD' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Noir Paddle Ring', price: '3400', priceCurrency: 'USD' } },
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
