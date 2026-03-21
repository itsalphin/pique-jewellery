// ─── Product Types ──────────────────────────────────────────────────────────

export type ProductLabel = 'new' | 'limited' | 'bestseller' | 'custom' | 'exclusive' | 'sold-out'

export type MetalType = 'yellow-gold' | 'white-gold' | 'rose-gold' | 'sterling-silver' | 'black-gold'

export type ProductCategory = 'pendant' | 'bracelet' | 'ring' | 'earrings' | 'set'

export interface ProductVariant {
  id: string
  name: string
  metalType: MetalType
  price: number
  inStock: boolean
  sku: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  type: 'main' | 'lifestyle' | 'detail' | 'scale' | 'packaging'
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle?: string
  description: string
  longDescription?: string
  storySnippet: string
  category: ProductCategory
  collection: string
  labels: ProductLabel[]
  price: number
  priceRange?: { min: number; max: number }
  variants: ProductVariant[]
  images: ProductImage[]
  materials: string[]
  dimensions?: string
  weight?: string
  finish: string
  stoneType?: string
  isCustomizable: boolean
  customOptions?: CustomOption[]
  careInstructions?: string
  packaging: string
  warranty: string
  shippingDays: string
  featured: boolean
  sortOrder: number
  sport: string
  metaTitle?: string
  metaDescription?: string
}

// ─── Custom Builder Types ────────────────────────────────────────────────────

export type CustomOptionType = 'engraving' | 'stone' | 'metal' | 'size' | 'chain-length' | 'motif'

export interface CustomOption {
  id: string
  type: CustomOptionType
  label: string
  required: boolean
  choices?: CustomChoice[]
  maxLength?: number
  placeholder?: string
}

export interface CustomChoice {
  id: string
  label: string
  value: string
  priceModifier: number
  colorHex?: string
  imageUrl?: string
}

export interface CustomOrder {
  productId: string
  selections: Record<string, string>
  engraving?: string
  totalPrice: number
  notes?: string
}

// ─── Collection Types ───────────────────────────────────────────────────────

export type CollectionTier = 'whisper' | 'chronicle' | 'odyssey'

export interface CollectionMood {
  palette: {
    accent: string
    accentLight: string
    accentMuted: string
    gradient: string
    overlayFrom: string
    overlayTo: string
    textAccent: string
  }
  editorialVoice: string
  microCopy: {
    browseLabel: string
    cardCta: string
    emptyState: string
  }
}

export interface Collection {
  id: string
  slug: string
  name: string
  tier: CollectionTier
  tagline: string
  narrativeTagline: string
  description: string
  editorialIntro: string
  coverImage: string
  bannerImage: string
  products: string[]
  featured: boolean
  isLimited: boolean
  launchDate?: string
  pieceCount?: number
  sport: string
  colorAccent: string
  mood: CollectionMood
  priceRange: { min: number; max: number }
  sortOrder: number
}

// ─── Drop Types ─────────────────────────────────────────────────────────────

export interface Drop {
  id: string
  name: string
  subtitle: string
  description: string
  coverImage: string
  launchDate: string
  endDate?: string
  totalPieces: number
  piecesRemaining: number
  price: number
  productIds: string[]
  isLive: boolean
  isUpcoming: boolean
  isSoldOut: boolean
  memberOnly: boolean
}

// ─── Membership Types ───────────────────────────────────────────────────────

export type MembershipTier = 'court' | 'signature' | 'legacy'

export interface MembershipBenefit {
  icon: string
  title: string
  description: string
}

export interface MembershipPlan {
  tier: MembershipTier
  name: string
  price: number
  billingPeriod: 'annual'
  tagline: string
  benefits: MembershipBenefit[]
  featured: boolean
}

// ─── Testimonial Types ──────────────────────────────────────────────────────

export interface Testimonial {
  id: string
  quote: string
  author: string
  title: string
  imageUrl: string
  rating: number
  verified: boolean
  productName?: string
}

// ─── Navigation Types ───────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  children?: NavChild[]
  featured?: NavFeatured
}

export interface NavChild {
  label: string
  href: string
  description?: string
}

export interface NavFeatured {
  label: string
  href: string
  imageUrl: string
  caption: string
}
