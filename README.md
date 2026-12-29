# PIQUÉ — Luxury Pickleball Jewelry

A premium e-commerce storefront for luxury pickleball-inspired jewelry, built with Next.js and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS with custom luxury theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Payments**: Stripe integration
- **Fonts**: Cormorant Garamond (display) + Inter (body)

## Features

- Responsive design with mobile-first approach
- Product catalog with filtering, search, and sorting
- Interactive mega menu navigation
- Wishlist with local storage persistence
- Shopping cart with promo code support
- Cookie consent with granular preferences
- Google Analytics integration
- Accessibility fixes, tested against WCAG 2.2 AA with axe-core, the keyboard and a phone-size screen
- Rate-limited API routes
- Security headers (CSP, HSTS, XSS protection)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Create a `.env` file with:

```
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```
