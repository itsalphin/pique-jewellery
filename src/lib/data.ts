import type {
  Product,
  Collection,
  Drop,
  Testimonial,
  NavItem,
  MembershipPlan,
} from './types'

// ─── Navigation ────────────────────────────────────────────────────────────

export const navigation: NavItem[] = [
  {
    label: 'New',
    href: '/collections/new',
    featured: {
      label: 'The Victory Drop',
      href: '/collections/victory',
      imageUrl: 'https://images.unsplash.com/photo-1597058604159-8d0c35b2cc68?w=600&h=750&fit=crop&q=80',
      caption: 'Limited — 50 Pieces',
    },
    children: [
      { label: 'New Arrivals', href: '/collections/new' },
      { label: 'Limited Editions', href: '/collections/limited' },
      { label: 'Exclusive Drops', href: '/drops' },
      { label: 'Restocked', href: '/collections/restocked' },
    ],
  },
  {
    label: 'Collections',
    href: '/collections',
    featured: {
      label: 'Noir Collection',
      href: '/collections/noir',
      imageUrl: 'https://images.unsplash.com/photo-1651752090085-50375d90bf8b?w=600&h=750&fit=crop&q=80',
      caption: 'Black & Gold — Now Live',
    },
    children: [
      { label: 'Victory', href: '/collections/victory', description: 'For champions' },
      { label: 'Signature', href: '/collections/signature', description: 'Personal expression' },
      { label: 'Court', href: '/collections/court', description: 'On-court elegance' },
      { label: 'Crown', href: '/collections/crown', description: 'Tournament prestige' },
      { label: 'Legacy', href: '/collections/legacy', description: 'Timeless investment' },
      { label: 'Noir', href: '/collections/noir', description: 'Black & gold drama' },
      { label: 'Gold Edition', href: '/collections/gold-edition', description: 'Purist gold' },
    ],
  },
  {
    label: 'Pendants',
    href: '/category/pendants',
    children: [
      { label: 'All Pendants', href: '/category/pendants' },
      { label: 'Pickleball Pendants', href: '/category/pendants/pickleball' },
      { label: 'Championship Pendants', href: '/category/pendants/championship' },
      { label: 'Custom Pendants', href: '/category/pendants/custom' },
    ],
  },
  {
    label: 'Bracelets',
    href: '/category/bracelets',
    children: [
      { label: 'All Bracelets', href: '/category/bracelets' },
      { label: 'Tennis Bracelets', href: '/category/bracelets/tennis' },
      { label: 'Bangle', href: '/category/bracelets/bangle' },
      { label: 'Chain', href: '/category/bracelets/chain' },
    ],
  },
  {
    label: 'Custom',
    href: '/custom',
    featured: {
      label: 'Build Your Piece',
      href: '/custom',
      imageUrl: 'https://images.unsplash.com/photo-1582043568223-338d62fc01fe?w=600&h=750&fit=crop&q=80',
      caption: 'Bespoke from $1,200',
    },
    children: [
      { label: 'Custom Builder', href: '/custom' },
      { label: 'Bespoke Commission', href: '/custom/commission' },
      { label: 'Championship Pieces', href: '/custom/championship' },
      { label: 'Team Orders', href: '/custom/team' },
    ],
  },
  {
    label: 'Gifts',
    href: '/gifts',
    children: [
      { label: 'Gift Guide', href: '/gifts' },
      { label: 'Gift Cards', href: '/gifts/cards' },
      { label: 'Gift Wrapping', href: '/gifts/wrapping' },
      { label: 'Personalized Gifts', href: '/gifts/personalized' },
    ],
  },
  {
    label: 'Membership',
    href: '/membership',
    children: [
      { label: 'Overview', href: '/membership' },
      { label: 'Court Tier', href: '/membership#court' },
      { label: 'Signature Tier', href: '/membership#signature' },
      { label: 'Legacy Tier', href: '/membership#legacy' },
      { label: 'Drop Calendar', href: '/drops/calendar' },
    ],
  },
]

// ─── Collections ────────────────────────────────────────────────────────────

export const collections: Collection[] = [
  {
    id: 'col-victory',
    slug: 'victory',
    name: 'Victory',
    tagline: 'For those who play for legacy.',
    description:
      'The Victory collection transforms the moment of triumph into wearable art. Each piece is crafted to mark achievement — your championship, your season, your game.',
    coverImage: 'https://images.unsplash.com/photo-1673640525972-3c0dd5e6a933?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1673640525972-3c0dd5e6a933?w=1600&h=900&fit=crop&q=80',
    products: ['prod-001', 'prod-002', 'prod-003'],
    featured: true,
    isLimited: true,
    launchDate: '2025-03-01',
    pieceCount: 50,
    sport: 'pickleball',
    colorAccent: '#C9A84C',
    sortOrder: 1,
  },
  {
    id: 'col-noir',
    slug: 'noir',
    name: 'Noir',
    tagline: 'Black gold. Absolute edge.',
    description:
      'The Noir collection is our darkest and most commanding statement — black rhodium meets 18k gold in a high-contrast masterwork for the bold collector.',
    coverImage: 'https://images.unsplash.com/photo-1651752090085-50375d90bf8b?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1651752090085-50375d90bf8b?w=1600&h=900&fit=crop&q=80',
    products: ['prod-004', 'prod-005'],
    featured: true,
    isLimited: false,
    sport: 'pickleball',
    colorAccent: '#1A1A1A',
    sortOrder: 2,
  },
  {
    id: 'col-crown',
    slug: 'crown',
    name: 'Crown',
    tagline: 'Championship jewelry for the elite.',
    description:
      'Reserved for tournament champions and serious collectors, the Crown collection features diamond-set pieces that command attention both on and off the court.',
    coverImage: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=1600&h=900&fit=crop&q=80',
    products: ['prod-006', 'prod-007'],
    featured: true,
    isLimited: true,
    pieceCount: 25,
    sport: 'pickleball',
    colorAccent: '#E8C967',
    sortOrder: 3,
  },
  {
    id: 'col-signature',
    slug: 'signature',
    name: 'Signature',
    tagline: 'Your game. Your identity.',
    description:
      'The Signature collection is built around personalization — each piece fully customizable with your name, number, date, or milestone to become a truly one-of-a-kind object.',
    coverImage: 'https://images.unsplash.com/photo-1585711715631-1e6bf224f092?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1585711715631-1e6bf224f092?w=1600&h=900&fit=crop&q=80',
    products: ['prod-008', 'prod-009', 'prod-010'],
    featured: false,
    isLimited: false,
    sport: 'pickleball',
    colorAccent: '#C9A84C',
    sortOrder: 4,
  },
  {
    id: 'col-legacy',
    slug: 'legacy',
    name: 'Legacy',
    tagline: 'Investments in excellence.',
    description:
      'The Legacy collection is our highest tier — solid gold construction, VS-clarity diamonds, and pieces designed to appreciate in value as your story grows.',
    coverImage: 'https://images.unsplash.com/photo-1758995115867-4ef47c98824e?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1758995115867-4ef47c98824e?w=1600&h=900&fit=crop&q=80',
    products: ['prod-011', 'prod-012'],
    featured: false,
    isLimited: true,
    pieceCount: 10,
    sport: 'pickleball',
    colorAccent: '#9A7A2E',
    sortOrder: 5,
  },
  {
    id: 'col-court',
    slug: 'court',
    name: 'Court',
    tagline: 'Refined elegance for every match.',
    description:
      'The Court collection offers everyday luxury — pieces elegant enough for the evening, crafted to hold the spirit of the game without announcing it loudly.',
    coverImage: 'https://images.unsplash.com/flagged/photo-1565241651368-35437ca5563f?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/flagged/photo-1565241651368-35437ca5563f?w=1600&h=900&fit=crop&q=80',
    products: ['prod-013', 'prod-014', 'prod-015'],
    featured: false,
    isLimited: false,
    sport: 'pickleball',
    colorAccent: '#C8C8C8',
    sortOrder: 6,
  },
]

// ─── Products ───────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    id: 'prod-001',
    slug: 'victory-pendant-18k',
    name: 'Victory Pendant',
    subtitle: '18k Yellow Gold',
    description:
      'A statement pendant formed around the iconic silhouette of the pickleball — hand-polished 18k yellow gold with a brushed satin field and high-polish edge.',
    longDescription:
      'The Victory Pendant is our flagship piece. Sculpted in solid 18k yellow gold, the pickleball profile is rendered with architectural precision — every detail faithful, every surface deliberate. The inner field is brush-finished to catch diffused light; the outer rim is polished to a mirror edge. At the rear, a concealed bail allows the pendant to lay flush against the décolletage. Presented in our signature black lacquer box.',
    category: 'pendant',
    collection: 'victory',
    labels: ['new', 'limited'],
    price: 2800,
    priceRange: { min: 2800, max: 4200 },
    variants: [
      { id: 'v-001-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 2800, inStock: true, sku: 'VIC-PEN-YG-18K' },
      { id: 'v-001-wg', name: '18k White Gold', metalType: 'white-gold', price: 3100, inStock: true, sku: 'VIC-PEN-WG-18K' },
      { id: 'v-001-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 2950, inStock: true, sku: 'VIC-PEN-RG-18K' },
    ],
    images: [
      { id: 'img-001-1', url: 'https://images.unsplash.com/photo-1597058604159-8d0c35b2cc68?w=800&h=1000&fit=crop&q=80', alt: 'Victory Pendant 18k Yellow Gold front view', type: 'main' },
      { id: 'img-001-2', url: 'https://images.unsplash.com/photo-1596564088008-74344b4ae9af?w=800&h=1000&fit=crop&q=80', alt: 'Victory Pendant close-up detail', type: 'detail' },
      { id: 'img-001-3', url: 'https://images.unsplash.com/photo-1708390250224-5bb7d58acfde?w=800&h=1000&fit=crop&q=80', alt: 'Victory Pendant worn lifestyle', type: 'lifestyle' },
      { id: 'img-001-4', url: 'https://images.unsplash.com/photo-1677466894051-010aa2b2c07b?w=800&h=1000&fit=crop&q=80', alt: 'Victory Pendant packaging', type: 'packaging' },
    ],
    materials: ['18k Solid Gold', 'Rhodium-finished bail'],
    dimensions: '18mm × 18mm × 3mm',
    weight: '7.2g',
    finish: 'Satin field / polished edge',
    isCustomizable: true,
    customOptions: [
      {
        id: 'co-eng', type: 'engraving', label: 'Engraving (rear)',
        required: false, maxLength: 20, placeholder: 'Name, date or initials',
      },
    ],
    careInstructions: 'Store in the provided cloth pouch. Clean with a soft dry cloth. Avoid contact with chemicals, perfumes, and chlorine.',
    packaging: 'Signature black lacquer box with suede interior and branded ribbon',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: true,
    sortOrder: 1,
    sport: 'pickleball',
    metaTitle: 'Victory Pendant — 18k Gold Pickleball Jewelry | PIQUÉ',
    metaDescription: 'Limited edition 18k gold pickleball pendant. Hand-polished, satin-finished. 50 pieces only. Ships in custom luxury packaging.',
  },
  {
    id: 'prod-002',
    slug: 'diamond-court-bracelet',
    name: 'Court Tennis Bracelet',
    subtitle: 'White Gold & Diamonds',
    description:
      'A classic tennis bracelet reimagined for court culture — 18k white gold set with VS-clarity round brilliants, each stone individually prong-set by hand.',
    longDescription:
      'The Court Tennis Bracelet brings the heritage of fine jewelry to the pickleball court. Forty VS2-clarity round brilliant diamonds — each 0.05ct — are prong-set along a supple white gold link chain. The clasp features a secure box mechanism with concealed release. Sized to sit flush against the wrist for active wear without sacrificing elegance.',
    category: 'bracelet',
    collection: 'court',
    labels: ['bestseller'],
    price: 6500,
    variants: [
      { id: 'v-002-wg', name: '18k White Gold', metalType: 'white-gold', price: 6500, inStock: true, sku: 'CRT-BRC-WG-18K' },
      { id: 'v-002-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 6500, inStock: true, sku: 'CRT-BRC-YG-18K' },
    ],
    images: [
      { id: 'img-002-1', url: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=800&h=1000&fit=crop&q=80', alt: 'Court Tennis Bracelet front view', type: 'main' },
      { id: 'img-002-2', url: 'https://images.unsplash.com/photo-1721807550979-6e662d370e92?w=800&h=1000&fit=crop&q=80', alt: 'Court Bracelet diamond detail', type: 'detail' },
      { id: 'img-002-3', url: 'https://images.unsplash.com/photo-1680068098899-a3b07db6c402?w=800&h=1000&fit=crop&q=80', alt: 'Court Bracelet on wrist', type: 'scale' },
    ],
    materials: ['18k White Gold', '2.0ct total VS2 Diamonds'],
    dimensions: '7-inch length / 4mm width',
    weight: '12.4g',
    finish: 'High polish',
    stoneType: 'VS2 Round Brilliant Diamonds',
    isCustomizable: false,
    packaging: 'Signature black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: true,
    sortOrder: 2,
    sport: 'pickleball',
  },
  {
    id: 'prod-003',
    slug: 'noir-paddle-ring',
    name: 'Noir Paddle Ring',
    subtitle: 'Black Rhodium & Yellow Gold',
    description:
      'Our most architectural piece — a bold black rhodium band with a micro-paddle silhouette in 18k gold, set against a brushed matte field.',
    category: 'ring',
    collection: 'noir',
    labels: ['new', 'limited'],
    price: 3400,
    variants: [
      { id: 'v-003-b', name: 'Black Rhodium / Yellow Gold', metalType: 'black-gold', price: 3400, inStock: true, sku: 'NR-RING-BR-YG' },
      { id: 'v-003-s', name: 'Sterling Silver / Yellow Gold', metalType: 'sterling-silver', price: 2200, inStock: false, sku: 'NR-RING-SS-YG' },
    ],
    images: [
      { id: 'img-003-1', url: 'https://images.unsplash.com/photo-1627293501081-a1f856f447b4?w=800&h=1000&fit=crop&q=80', alt: 'Noir Paddle Ring top view', type: 'main' },
      { id: 'img-003-2', url: 'https://images.unsplash.com/photo-1677316734745-057038106f80?w=800&h=1000&fit=crop&q=80', alt: 'Noir Paddle Ring side view', type: 'detail' },
    ],
    materials: ['18k Yellow Gold', 'Black Rhodium Plating'],
    dimensions: 'Band width: 8mm',
    finish: 'Brushed matte / polished inlay',
    isCustomizable: true,
    customOptions: [
      {
        id: 'co-size', type: 'size', label: 'Ring Size',
        required: true,
        choices: ['4','4.5','5','5.5','6','6.5','7','7.5','8','8.5','9','9.5','10'].map(s => ({
          id: `size-${s}`, label: s, value: s, priceModifier: 0,
        })),
      },
    ],
    packaging: 'Matte black ring box with gold interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: true,
    sortOrder: 3,
    sport: 'pickleball',
  },
  {
    id: 'prod-004',
    slug: 'crown-championship-pendant',
    name: 'Crown Championship Pendant',
    subtitle: '18k Gold & Diamonds',
    description:
      'The ultimate achievement piece. A crown motif in 18k gold, pavé-set with 0.85ct of VS-clarity diamonds across every surface.',
    category: 'pendant',
    collection: 'crown',
    labels: ['limited', 'exclusive'],
    price: 9800,
    variants: [
      { id: 'v-004-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 9800, inStock: true, sku: 'CRN-PEN-YG-DIA' },
    ],
    images: [
      { id: 'img-004-1', url: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=800&h=1000&fit=crop&q=80', alt: 'Crown Championship Pendant', type: 'main' },
      { id: 'img-004-2', url: 'https://images.unsplash.com/photo-1702721024378-18faa83a3b40?w=800&h=1000&fit=crop&q=80', alt: 'Crown Pendant diamond detail', type: 'detail' },
    ],
    materials: ['18k Solid Yellow Gold', '0.85ct VS1 Pavé Diamonds'],
    dimensions: '22mm × 20mm',
    weight: '14.8g',
    finish: 'High polish with pavé diamond surface',
    stoneType: 'VS1 Round Brilliant Diamonds',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng2', type: 'engraving', label: 'Championship Engraving', required: false, maxLength: 30, placeholder: 'Event, year, or team' },
    ],
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 4,
    sport: 'pickleball',
  },
  {
    id: 'prod-005',
    slug: 'signature-gold-studs',
    name: 'Signature Ball Studs',
    subtitle: '18k Yellow Gold',
    description:
      'Minimal perfection. An 8mm 18k gold sphere, polished to a mirror finish — the pickleball form distilled to its purest geometric expression.',
    category: 'earrings',
    collection: 'signature',
    labels: ['bestseller'],
    price: 1600,
    variants: [
      { id: 'v-005-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 1600, inStock: true, sku: 'SIG-EAR-YG-STUD' },
      { id: 'v-005-wg', name: '18k White Gold', metalType: 'white-gold', price: 1600, inStock: true, sku: 'SIG-EAR-WG-STUD' },
    ],
    images: [
      { id: 'img-005-1', url: 'https://images.unsplash.com/photo-1554726673-d178b7cac17a?w=800&h=1000&fit=crop&q=80', alt: 'Signature Ball Studs', type: 'main' },
      { id: 'img-005-2', url: 'https://images.unsplash.com/photo-1731441326210-bfcb6595e93a?w=800&h=1000&fit=crop&q=80', alt: 'Signature Ball Studs worn', type: 'lifestyle' },
    ],
    materials: ['18k Solid Gold', 'Butterfly push-backs'],
    dimensions: '8mm diameter',
    weight: '2.1g per piece',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Signature pair box with suede cushion',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: false,
    sortOrder: 5,
    sport: 'pickleball',
  },
  {
    id: 'prod-006',
    slug: 'legacy-chain-pendant',
    name: 'Legacy Chain Pendant',
    subtitle: '18k Gold',
    description:
      'A sculptural pendant suspended from an artisan-forged chain — each link hand-finished in 18k yellow gold, designed to move with effortless weight and quiet authority.',
    longDescription:
      'The Legacy Chain Pendant embodies restrained opulence. The pendant itself is a polished gold disc inscribed with the PIQUÉ emblem, while the chain features individually soldered oval links with alternating satin and polish finishes. The clasp is concealed within the final link for an unbroken visual line. A piece that speaks to permanence.',
    category: 'pendant',
    collection: 'legacy',
    labels: ['new'],
    price: 3200,
    variants: [
      { id: 'v-006-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 3200, inStock: true, sku: 'LEG-PEN-YG-18K' },
      { id: 'v-006-wg', name: '18k White Gold', metalType: 'white-gold', price: 3400, inStock: true, sku: 'LEG-PEN-WG-18K' },
    ],
    images: [
      { id: 'img-006-1', url: 'https://images.unsplash.com/photo-1596564088008-74344b4ae9af?w=800&h=1000&fit=crop&q=80', alt: 'Legacy Chain Pendant front view', type: 'main' },
      { id: 'img-006-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Legacy Chain Pendant detail view', type: 'detail' },
    ],
    materials: ['18k Solid Gold', 'Hand-soldered chain links'],
    dimensions: '20mm pendant / 22-inch chain',
    weight: '11.6g',
    finish: 'Alternating satin and high polish',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-006', type: 'engraving', label: 'Rear Engraving', required: false, maxLength: 15, placeholder: 'Initials or date' },
    ],
    packaging: 'Signature black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: true,
    sortOrder: 6,
    sport: 'pickleball',
  },
  {
    id: 'prod-007',
    slug: 'court-medallion',
    name: 'Court Medallion',
    subtitle: 'White Gold & Emerald',
    description:
      'A commanding medallion in 18k white gold, centered with a vivid natural emerald — the court insignia reimagined as a wearable emblem of mastery.',
    longDescription:
      'The Court Medallion features a 0.4ct natural Colombian emerald set in a bezel of polished white gold. The medallion face carries a micro-engraved court pattern radiating from the center stone. Suspended from a 20-inch wheat chain with a secure lobster clasp. Limited to 30 pieces worldwide.',
    category: 'pendant',
    collection: 'court',
    labels: ['limited'],
    price: 4500,
    variants: [
      { id: 'v-007-wg', name: '18k White Gold / Emerald', metalType: 'white-gold', price: 4500, inStock: true, sku: 'CRT-MED-WG-EM' },
      { id: 'v-007-yg', name: '18k Yellow Gold / Emerald', metalType: 'yellow-gold', price: 4500, inStock: true, sku: 'CRT-MED-YG-EM' },
    ],
    images: [
      { id: 'img-007-1', url: 'https://images.unsplash.com/photo-1598009632415-1b42a2c686b6?w=800&h=1000&fit=crop&q=80', alt: 'Court Medallion front view', type: 'main' },
      { id: 'img-007-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Court Medallion detail view', type: 'detail' },
    ],
    materials: ['18k White Gold', '0.4ct Natural Colombian Emerald'],
    dimensions: '24mm diameter / 20-inch chain',
    weight: '13.2g',
    finish: 'High polish with micro-engraved face',
    stoneType: 'Natural Colombian Emerald',
    isCustomizable: false,
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 7,
    sport: 'pickleball',
  },
  {
    id: 'prod-008',
    slug: 'noir-statement-pendant',
    name: 'Noir Statement Pendant',
    subtitle: 'Black Rhodium',
    description:
      'Our darkest pendant — black rhodium over 18k gold, with a matte-finish surface that absorbs light and commands the room in silence.',
    longDescription:
      'The Noir Statement Pendant pushes the boundary of what fine jewelry can be. A heavy gold core is plated in black rhodium for an obsidian-like finish, then selectively hand-polished to reveal gold accents along the edges. The result is a pendant that appears to float in shadow. Paired with a black rhodium-plated chain for total tonal unity.',
    category: 'pendant',
    collection: 'noir',
    labels: ['new', 'exclusive'],
    price: 3800,
    variants: [
      { id: 'v-008-br', name: 'Black Rhodium / 18k Gold', metalType: 'black-gold', price: 3800, inStock: true, sku: 'NR-PEN-BR-18K' },
      { id: 'v-008-yg', name: '18k Yellow Gold (unplated)', metalType: 'yellow-gold', price: 3500, inStock: true, sku: 'NR-PEN-YG-18K' },
    ],
    images: [
      { id: 'img-008-1', url: 'https://images.unsplash.com/photo-1601045616457-a587336a68c7?w=800&h=1000&fit=crop&q=80', alt: 'Noir Statement Pendant front view', type: 'main' },
      { id: 'img-008-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Noir Statement Pendant detail view', type: 'detail' },
    ],
    materials: ['18k Yellow Gold core', 'Black Rhodium plating'],
    dimensions: '22mm × 18mm / 20-inch chain',
    weight: '10.4g',
    finish: 'Matte black rhodium with polished gold reveals',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-008', type: 'engraving', label: 'Concealed Engraving', required: false, maxLength: 20, placeholder: 'Hidden message' },
    ],
    packaging: 'Matte black presentation box with gold interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: false,
    sortOrder: 8,
    sport: 'pickleball',
  },
  {
    id: 'prod-009',
    slug: 'victory-chain-bracelet',
    name: 'Victory Chain Bracelet',
    subtitle: '18k Yellow Gold',
    description:
      'A bold link bracelet in solid 18k yellow gold — each oversized link hand-polished to a mirror finish, connected by concealed pin joints for fluid movement.',
    longDescription:
      'The Victory Chain Bracelet is engineered for presence. Twelve oversized rectangular links sit flush on the wrist, connected by internal pin mechanisms that allow natural articulation without visible hardware. The clasp is integrated into the final link, maintaining the unbroken chain aesthetic. Weighing over 28 grams of solid gold, this is a bracelet designed to be felt as much as seen.',
    category: 'bracelet',
    collection: 'victory',
    labels: ['bestseller'],
    price: 4200,
    variants: [
      { id: 'v-009-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 4200, inStock: true, sku: 'VIC-BRC-YG-18K' },
      { id: 'v-009-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 4200, inStock: true, sku: 'VIC-BRC-RG-18K' },
    ],
    images: [
      { id: 'img-009-1', url: 'https://images.unsplash.com/photo-1721807550979-6e662d370e92?w=800&h=1000&fit=crop&q=80', alt: 'Victory Chain Bracelet front view', type: 'main' },
      { id: 'img-009-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Victory Chain Bracelet detail view', type: 'detail' },
    ],
    materials: ['18k Solid Yellow Gold', 'Internal pin joint mechanism'],
    dimensions: '7.5-inch length / 10mm width',
    weight: '28.6g',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Signature black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: true,
    sortOrder: 9,
    sport: 'pickleball',
  },
  {
    id: 'prod-010',
    slug: 'crown-diamond-bangle',
    name: 'Crown Diamond Bangle',
    subtitle: 'White Gold & Diamonds',
    description:
      'A rigid bangle in 18k white gold, channel-set with 1.5 carats of VS-clarity diamonds in a continuous band of brilliance — our most prestigious bracelet.',
    longDescription:
      'The Crown Diamond Bangle represents the pinnacle of our bracelet collection. Sixty round brilliant diamonds are channel-set into a seamless white gold track that wraps the entire circumference. The bangle opens via a hidden hinge and secures with a double-safety clasp. Each diamond is individually graded and certified. Limited to 25 pieces.',
    category: 'bracelet',
    collection: 'crown',
    labels: ['limited', 'exclusive'],
    price: 8900,
    variants: [
      { id: 'v-010-wg', name: '18k White Gold / Diamonds', metalType: 'white-gold', price: 8900, inStock: true, sku: 'CRN-BNG-WG-DIA' },
      { id: 'v-010-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 8900, inStock: true, sku: 'CRN-BNG-YG-DIA' },
    ],
    images: [
      { id: 'img-010-1', url: 'https://images.unsplash.com/photo-1680068098899-a3b07db6c402?w=800&h=1000&fit=crop&q=80', alt: 'Crown Diamond Bangle front view', type: 'main' },
      { id: 'img-010-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Crown Diamond Bangle detail view', type: 'detail' },
    ],
    materials: ['18k White Gold', '1.5ct total VS1 Round Brilliant Diamonds'],
    dimensions: '65mm internal diameter / 5mm width',
    weight: '22.8g',
    finish: 'High polish with channel-set diamond track',
    stoneType: 'VS1 Round Brilliant Diamonds',
    isCustomizable: false,
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 10,
    sport: 'pickleball',
  },
  {
    id: 'prod-011',
    slug: 'signature-link-bracelet',
    name: 'Signature Link Bracelet',
    subtitle: 'Rose Gold',
    description:
      'An elegant everyday bracelet in 18k rose gold — delicate oval links with a warm blush tone, designed to layer or stand alone with understated confidence.',
    longDescription:
      'The Signature Link Bracelet is our most wearable bracelet design. Crafted in 18k rose gold, each oval link is individually shaped and polished before being hand-assembled into a supple, flowing chain. The warm rose hue flatters every skin tone and pairs beautifully with our pendant collection. Features an adjustable toggle clasp for a custom fit.',
    category: 'bracelet',
    collection: 'signature',
    labels: ['new'],
    price: 3600,
    variants: [
      { id: 'v-011-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 3600, inStock: true, sku: 'SIG-BRC-RG-18K' },
      { id: 'v-011-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 3600, inStock: true, sku: 'SIG-BRC-YG-18K' },
    ],
    images: [
      { id: 'img-011-1', url: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=800&h=1000&fit=crop&q=80', alt: 'Signature Link Bracelet front view', type: 'main' },
      { id: 'img-011-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Signature Link Bracelet detail view', type: 'detail' },
    ],
    materials: ['18k Rose Gold', 'Toggle clasp mechanism'],
    dimensions: '7-inch length / 6mm width',
    weight: '14.2g',
    finish: 'Satin polish with rose gold warmth',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-011', type: 'engraving', label: 'Clasp Engraving', required: false, maxLength: 10, placeholder: 'Initials' },
    ],
    packaging: 'Signature black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: false,
    sortOrder: 11,
    sport: 'pickleball',
  },
  {
    id: 'prod-012',
    slug: 'victory-drop-earrings',
    name: 'Victory Drop Earrings',
    subtitle: '18k Gold & Diamonds',
    description:
      'Elongated drop earrings in 18k yellow gold, each terminating in a pavé-set diamond sphere — movement and light captured in miniature.',
    longDescription:
      'The Victory Drop Earrings feature a slender gold bar that transitions into a freely suspended diamond-encrusted sphere. Each sphere is set with 24 round brilliant diamonds totaling 0.3ct per earring. The post mechanism includes a secure friction back for confident wear. These earrings catch and scatter light with every movement, creating a subtle cascade of brilliance.',
    category: 'earrings',
    collection: 'victory',
    labels: ['new'],
    price: 2400,
    variants: [
      { id: 'v-012-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 2400, inStock: true, sku: 'VIC-EAR-YG-DIA' },
      { id: 'v-012-wg', name: '18k White Gold / Diamonds', metalType: 'white-gold', price: 2400, inStock: true, sku: 'VIC-EAR-WG-DIA' },
    ],
    images: [
      { id: 'img-012-1', url: 'https://images.unsplash.com/photo-1731441326210-bfcb6595e93a?w=800&h=1000&fit=crop&q=80', alt: 'Victory Drop Earrings front view', type: 'main' },
      { id: 'img-012-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Victory Drop Earrings detail view', type: 'detail' },
    ],
    materials: ['18k Yellow Gold', '0.6ct total VS2 Round Brilliant Diamonds'],
    dimensions: '42mm drop length / 8mm sphere',
    weight: '4.8g per pair',
    finish: 'High polish with pavé diamond spheres',
    stoneType: 'VS2 Round Brilliant Diamonds',
    isCustomizable: false,
    packaging: 'Signature pair box with suede cushion',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: true,
    sortOrder: 12,
    sport: 'pickleball',
  },
  {
    id: 'prod-013',
    slug: 'court-hoop-earrings',
    name: 'Court Hoop Earrings',
    subtitle: 'White Gold',
    description:
      'Refined hoop earrings in 18k white gold — a clean, modern oval profile with a secure hinged closure, sized for effortless everyday elegance.',
    longDescription:
      'The Court Hoop Earrings are designed for the player who values understated refinement. Each hoop is forged from a single piece of 18k white gold, shaped into a slightly elongated oval that follows the natural line of the jaw. The hinged click-top closure ensures security without compromising the clean silhouette. These hoops pair naturally with every piece in the Court collection.',
    category: 'earrings',
    collection: 'court',
    labels: ['bestseller'],
    price: 1800,
    variants: [
      { id: 'v-013-wg', name: '18k White Gold', metalType: 'white-gold', price: 1800, inStock: true, sku: 'CRT-EAR-WG-HOOP' },
      { id: 'v-013-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 1800, inStock: true, sku: 'CRT-EAR-YG-HOOP' },
    ],
    images: [
      { id: 'img-013-1', url: 'https://images.unsplash.com/photo-1554726673-d178b7cac17a?w=800&h=1000&fit=crop&q=80', alt: 'Court Hoop Earrings front view', type: 'main' },
      { id: 'img-013-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Court Hoop Earrings detail view', type: 'detail' },
    ],
    materials: ['18k White Gold', 'Hinged click-top closure'],
    dimensions: '28mm × 22mm oval profile',
    weight: '5.6g per pair',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Signature pair box with suede cushion',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: false,
    sortOrder: 13,
    sport: 'pickleball',
  },
]

// ─── Drops ──────────────────────────────────────────────────────────────────

export const drops: Drop[] = [
  {
    id: 'drop-001',
    name: 'Victory Drop I',
    subtitle: 'The inaugural release.',
    description:
      'Fifty numbered pieces. The Victory Pendant in 18k yellow gold — our first limited drop, designed to mark the beginning of something lasting.',
    coverImage: 'https://images.unsplash.com/photo-1598009632415-1b42a2c686b6?w=800&h=1000&fit=crop&q=80',
    launchDate: '2025-03-15T12:00:00Z',
    totalPieces: 50,
    piecesRemaining: 23,
    price: 2800,
    productIds: ['prod-001'],
    isLive: true,
    isUpcoming: false,
    isSoldOut: false,
    memberOnly: false,
  },
  {
    id: 'drop-002',
    name: 'Crown Series — Members Only',
    subtitle: 'Legacy tier exclusive.',
    description:
      'Twenty-five championship crown pendants, available exclusively to Legacy and Signature members before public release.',
    coverImage: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=800&h=1000&fit=crop&q=80',
    launchDate: '2025-04-01T12:00:00Z',
    totalPieces: 25,
    piecesRemaining: 25,
    price: 9800,
    productIds: ['prod-004'],
    isLive: false,
    isUpcoming: true,
    isSoldOut: false,
    memberOnly: true,
  },
  {
    id: 'drop-003',
    name: 'Noir Collection Launch',
    subtitle: 'Spring darkness.',
    description:
      'The complete Noir collection — black rhodium and yellow gold in absolute contrast. No limit on quantity, but built individually to order.',
    coverImage: 'https://images.unsplash.com/photo-1627293501081-a1f856f447b4?w=800&h=1000&fit=crop&q=80',
    launchDate: '2025-04-20T12:00:00Z',
    totalPieces: 999,
    piecesRemaining: 999,
    price: 3400,
    productIds: ['prod-003'],
    isLive: false,
    isUpcoming: true,
    isSoldOut: false,
    memberOnly: false,
  },
]

// ─── Testimonials ────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: 'test-001',
    quote:
      'I wore the Victory Pendant to every match of my tournament run. When I held the trophy, I was already wearing one. That\'s what this brand does — it makes winning feel inevitable.',
    author: 'Serena M.',
    title: 'National Champion, 5.0 Pro',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'Victory Pendant',
  },
  {
    id: 'test-002',
    quote:
      'I\'ve bought pieces from Cartier and Tiffany. This is different — it\'s made for me and my sport. The Court Bracelet is the most thoughtful piece of jewelry I own.',
    author: 'James R.',
    title: 'Collector & Competitive Player',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'Court Tennis Bracelet',
  },
  {
    id: 'test-003',
    quote:
      'My husband had the Crown pendant custom engraved with our championship year. He received more compliments on that piece than any jewelry he\'s ever owned. The craftsmanship is extraordinary.',
    author: 'Caroline H.',
    title: 'Gift Buyer',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'Crown Championship Pendant',
  },
  {
    id: 'test-004',
    quote:
      'As someone who plays five days a week, I needed jewelry that could keep up. The quality is everything luxury should be — it doesn\'t announce itself loudly, it just is.',
    author: 'Priya K.',
    title: 'Senior Pro Player',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
  },
]

// ─── Membership Plans ────────────────────────────────────────────────────────

export const membershipPlans: MembershipPlan[] = [
  {
    tier: 'court',
    name: 'Court',
    price: 250,
    billingPeriod: 'annual',
    tagline: 'Your first step into the inner circle.',
    benefits: [
      { icon: 'tag', title: 'Early drop access (24hr)', description: 'Shop limited drops 24 hours before public release' },
      { icon: 'package', title: 'Complimentary cleaning cloth', description: 'Professional jewelry care kit with first purchase' },
      { icon: 'truck', title: 'Free priority shipping', description: 'Express shipping on all orders' },
      { icon: 'gift', title: 'Birthday reward', description: '$100 credit on your membership anniversary' },
    ],
    featured: false,
  },
  {
    tier: 'signature',
    name: 'Signature',
    price: 600,
    billingPeriod: 'annual',
    tagline: 'Reserved for the serious collector.',
    benefits: [
      { icon: 'tag', title: 'Early drop access (72hr)', description: 'Shop limited drops 72 hours before any public access' },
      { icon: 'star', title: 'Members-only editions', description: 'Exclusive colorways and engravings unavailable to the public' },
      { icon: 'phone', title: 'Concierge priority line', description: 'Direct access to our jewelry concierge' },
      { icon: 'refresh', title: 'Free annual polishing', description: 'Return any piece for complimentary professional polish' },
      { icon: 'percent', title: '10% custom order discount', description: 'All custom and bespoke orders at reduced rate' },
    ],
    featured: true,
  },
  {
    tier: 'legacy',
    name: 'Legacy',
    price: 1500,
    billingPeriod: 'annual',
    tagline: 'For collectors who define the culture.',
    benefits: [
      { icon: 'clock', title: 'First access — always', description: 'Every drop, before Signature and Court members' },
      { icon: 'crown', title: 'Legacy-only commissions', description: 'Access to hand-crafted bespoke pieces not available elsewhere' },
      { icon: 'camera', title: 'Collector showcase feature', description: 'Featured in our editorial content and campaigns' },
      { icon: 'tool', title: 'Lifetime repair & care', description: 'All pieces repaired and polished for life at no charge' },
      { icon: 'video', title: 'Virtual styling session', description: 'One-on-one with our lead designer per quarter' },
      { icon: 'award', title: 'Founding member plaque', description: 'Hand-engraved plaque certifying Legacy status' },
    ],
    featured: false,
  },
]

// ─── Utility helpers ─────────────────────────────────────────────────────────

export function getProductsByCollection(slug: string): Product[] {
  return products.filter(p => p.collection === slug)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find(c => c.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured).sort((a, b) => a.sortOrder - b.sortOrder)
}

export function getActiveDrop(): Drop | undefined {
  return drops.find(d => d.isLive && !d.isSoldOut)
}

export function getUpcomingDrops(): Drop[] {
  return drops.filter(d => d.isUpcoming).sort(
    (a, b) => new Date(a.launchDate).getTime() - new Date(b.launchDate).getTime()
  )
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category).sort((a, b) => a.sortOrder - b.sortOrder)
}

export function getAllProducts(): Product[] {
  return products.sort((a, b) => a.sortOrder - b.sortOrder)
}
