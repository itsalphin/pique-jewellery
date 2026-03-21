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
      label: 'The Whisper Collection',
      href: '/collections/whisper',
      imageUrl: 'https://images.unsplash.com/flagged/photo-1565241651368-35437ca5563f?w=600&h=750&fit=crop&q=80',
      caption: 'Quiet Beginnings',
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
      label: 'Odyssey Collection',
      href: '/collections/odyssey',
      imageUrl: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=600&h=750&fit=crop&q=80',
      caption: 'The Destination Was Always You',
    },
    children: [
      { label: 'Whisper', href: '/collections/whisper', description: 'Quiet elegance, kept close' },
      { label: 'Chronicle', href: '/collections/chronicle', description: 'Milestones, layered in gold' },
      { label: 'Odyssey', href: '/collections/odyssey', description: 'Legacy in the making' },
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
    id: 'col-whisper',
    slug: 'whisper',
    name: 'Whisper',
    tier: 'whisper',
    tagline: 'Some things are meant to be kept close.',
    narrativeTagline: 'Quiet beginnings. Understated elegance. Everyday intimacy.',
    description:
      'The Whisper collection is about the pieces you never take off — the ones that become part of your skin, part of your story before you even notice. Delicate, minimal, and deeply personal, each design speaks in a language only you understand.',
    editorialIntro:
      'There is a kind of beauty that doesn\'t announce itself. It sits against the collarbone, catches light only when you turn just so. The Whisper collection was born from that quiet conviction — that the most meaningful things are the ones we keep closest.',
    coverImage: 'https://images.unsplash.com/flagged/photo-1565241651368-35437ca5563f?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/flagged/photo-1565241651368-35437ca5563f?w=1600&h=900&fit=crop&q=80',
    products: ['prod-001', 'prod-005', 'prod-013', 'prod-014', 'prod-015'],
    featured: true,
    isLimited: false,
    sport: 'pickleball',
    colorAccent: '#E8DFC8',
    mood: {
      palette: {
        accent: '#E8DFC8',
        accentLight: '#FAF8F3',
        accentMuted: '#C9B98A',
        gradient: 'linear-gradient(135deg, #FAF8F3 0%, #E8DFC8 40%, #C9B98A 100%)',
        overlayFrom: 'rgba(250,248,243,0.95)',
        overlayTo: 'rgba(232,223,200,0.6)',
        textAccent: '#9A8B6C',
      },
      editorialVoice: 'intimate, hushed, tender',
      microCopy: {
        browseLabel: 'Kept Close',
        cardCta: 'Discover the Whisper',
        emptyState: 'Something quiet is coming. Leave your name, and we\'ll tell you first.',
      },
    },
    priceRange: { min: 500, max: 2000 },
    sortOrder: 1,
  },
  {
    id: 'col-chronicle',
    slug: 'chronicle',
    name: 'Chronicle',
    tier: 'chronicle',
    tagline: 'Every clasp holds a turning point.',
    narrativeTagline: 'Milestones. Heritage. Layers of meaning.',
    description:
      'The Chronicle collection marks the chapters of your life — the victories, the turning points, the moments that changed everything. These are pieces that carry weight, both in craftsmanship and in story. Substantial, artisan-crafted, and rich with intention.',
    editorialIntro:
      'Every life has its turning points. The promotion. The championship. The year everything changed. Chronicle exists to hold those chapters in gold and stone — pieces you\'ll reach for when you want to feel the full weight of where you\'ve been.',
    coverImage: 'https://images.unsplash.com/photo-1585711715631-1e6bf224f092?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1585711715631-1e6bf224f092?w=1600&h=900&fit=crop&q=80',
    products: ['prod-003', 'prod-006', 'prod-007', 'prod-008', 'prod-009', 'prod-011', 'prod-012', 'prod-016'],
    featured: true,
    isLimited: false,
    sport: 'pickleball',
    colorAccent: '#C9A84C',
    mood: {
      palette: {
        accent: '#C9A84C',
        accentLight: '#E8C967',
        accentMuted: '#9A7A2E',
        gradient: 'linear-gradient(135deg, #2A2015 0%, #1A1A1A 40%, #C9A84C20 100%)',
        overlayFrom: 'rgba(26,26,26,0.95)',
        overlayTo: 'rgba(201,168,76,0.1)',
        textAccent: '#E8C967',
      },
      editorialVoice: 'substantial, reflective, layered',
      microCopy: {
        browseLabel: 'The Chapters',
        cardCta: 'Read the Chronicle',
        emptyState: 'New chapters are being written. Stay close.',
      },
    },
    priceRange: { min: 2000, max: 7000 },
    sortOrder: 2,
  },
  {
    id: 'col-odyssey',
    slug: 'odyssey',
    name: 'Odyssey',
    tier: 'odyssey',
    tagline: 'The destination was always you.',
    narrativeTagline: 'Legacy. Grandeur. Once-in-a-lifetime significance.',
    description:
      'The Odyssey collection is for the moments that define a lifetime. These are heirlooms before they become heirlooms — statement pieces forged from rare materials, limited in number, and monumental in presence. Every piece is a destination.',
    editorialIntro:
      'Some journeys end where they were always meant to. The Odyssey collection is the culmination — pieces so singular they don\'t belong to a moment, they become one. Rare materials. Limited editions. The kind of jewelry that outlives the story it was made for.',
    coverImage: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=800&h=1000&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=1600&h=900&fit=crop&q=80',
    products: ['prod-002', 'prod-004', 'prod-010', 'prod-017', 'prod-018'],
    featured: true,
    isLimited: true,
    pieceCount: 25,
    sport: 'pickleball',
    colorAccent: '#B8C4D4',
    mood: {
      palette: {
        accent: '#B8C4D4',
        accentLight: '#D4DCE8',
        accentMuted: '#8A96A8',
        gradient: 'linear-gradient(135deg, #0A0E14 0%, #1A1A2E 40%, #B8C4D420 100%)',
        overlayFrom: 'rgba(10,14,20,0.95)',
        overlayTo: 'rgba(184,196,212,0.08)',
        textAccent: '#D4DCE8',
      },
      editorialVoice: 'monumental, reverent, once-in-a-lifetime',
      microCopy: {
        browseLabel: 'The Destination',
        cardCta: 'Begin the Odyssey',
        emptyState: 'Odyssey pieces are revealed by appointment. Request early access.',
      },
    },
    priceRange: { min: 7000, max: 15000 },
    sortOrder: 3,
  },
]

// ─── Products ───────────────────────────────────────────────────────────────

export const products: Product[] = [
  // ── WHISPER COLLECTION ($500–$2,000) ──────────────────────────────────────
  {
    id: 'prod-001',
    slug: 'whisper-pendant-gold',
    name: 'First Light Pendant',
    subtitle: '18k Yellow Gold',
    storySnippet: 'A quiet declaration, worn against the heart.',
    description:
      'A delicate pendant in 18k yellow gold — the pickleball silhouette reduced to its most essential form, resting on a fine cable chain.',
    longDescription:
      'The First Light Pendant is where many stories begin. A miniature pickleball form, hand-polished in 18k yellow gold, suspended from a barely-there cable chain. The profile is small enough to be private, refined enough to be unmistakable. It sits at the hollow of the throat, catching light only when the wearer moves. This is the piece you put on and never take off.',
    category: 'pendant',
    collection: 'whisper',
    labels: ['new', 'bestseller'],
    price: 850,
    priceRange: { min: 850, max: 1100 },
    variants: [
      { id: 'v-001-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 850, inStock: true, sku: 'WHP-PEN-YG-18K' },
      { id: 'v-001-wg', name: '18k White Gold', metalType: 'white-gold', price: 950, inStock: true, sku: 'WHP-PEN-WG-18K' },
      { id: 'v-001-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 900, inStock: true, sku: 'WHP-PEN-RG-18K' },
    ],
    images: [
      { id: 'img-001-1', url: 'https://images.unsplash.com/photo-1597058604159-8d0c35b2cc68?w=800&h=1000&fit=crop&q=80', alt: 'First Light Pendant front view', type: 'main' },
      { id: 'img-001-2', url: 'https://images.unsplash.com/photo-1596564088008-74344b4ae9af?w=800&h=1000&fit=crop&q=80', alt: 'First Light Pendant detail', type: 'detail' },
      { id: 'img-001-3', url: 'https://images.unsplash.com/photo-1708390250224-5bb7d58acfde?w=800&h=1000&fit=crop&q=80', alt: 'First Light Pendant lifestyle', type: 'lifestyle' },
    ],
    materials: ['18k Solid Gold', 'Fine cable chain'],
    dimensions: '10mm × 10mm × 1.5mm',
    weight: '2.8g',
    finish: 'Mirror polish',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng', type: 'engraving', label: 'Engraving (rear)', required: false, maxLength: 12, placeholder: 'Initials or date' },
    ],
    careInstructions: 'Store in the provided cloth pouch. Clean with a soft dry cloth. Avoid contact with chemicals and perfumes.',
    packaging: 'Linen pouch in ivory gift box with branded ribbon',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: true,
    sortOrder: 1,
    sport: 'pickleball',
    metaTitle: 'First Light Pendant — Whisper Collection | PIQUÉ',
    metaDescription: 'A delicate 18k gold pickleball pendant from the Whisper collection. Minimal, personal, and made to be kept close.',
  },
  {
    id: 'prod-005',
    slug: 'whisper-ball-studs',
    name: 'Hush Studs',
    subtitle: '18k Yellow Gold',
    storySnippet: 'Minimal perfection. The game, distilled to a whisper.',
    description:
      'An 8mm 18k gold sphere, polished to a mirror finish — the pickleball form distilled to its purest geometric expression.',
    category: 'earrings',
    collection: 'whisper',
    labels: ['bestseller'],
    price: 1600,
    variants: [
      { id: 'v-005-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 1600, inStock: true, sku: 'WHP-EAR-YG-STUD' },
      { id: 'v-005-wg', name: '18k White Gold', metalType: 'white-gold', price: 1600, inStock: true, sku: 'WHP-EAR-WG-STUD' },
    ],
    images: [
      { id: 'img-005-1', url: 'https://images.unsplash.com/photo-1554726673-d178b7cac17a?w=800&h=1000&fit=crop&q=80', alt: 'Hush Studs front view', type: 'main' },
      { id: 'img-005-2', url: 'https://images.unsplash.com/photo-1731441326210-bfcb6595e93a?w=800&h=1000&fit=crop&q=80', alt: 'Hush Studs lifestyle', type: 'lifestyle' },
    ],
    materials: ['18k Solid Gold', 'Butterfly push-backs'],
    dimensions: '8mm diameter',
    weight: '2.1g per piece',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Linen pouch in ivory gift box',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: true,
    sortOrder: 2,
    sport: 'pickleball',
  },
  {
    id: 'prod-013',
    slug: 'whisper-hoop-earrings',
    name: 'Sotto Voce Hoops',
    subtitle: 'White Gold',
    storySnippet: 'Understated. Effortless. The earring you reach for every morning.',
    description:
      'Refined hoop earrings in 18k white gold — a clean, modern oval profile with a secure hinged closure, sized for effortless everyday elegance.',
    longDescription:
      'The Sotto Voce Hoops are designed for the one who values understated refinement. Each hoop is forged from a single piece of 18k white gold, shaped into a slightly elongated oval that follows the natural line of the jaw. The hinged click-top closure ensures security without compromising the clean silhouette.',
    category: 'earrings',
    collection: 'whisper',
    labels: ['bestseller'],
    price: 1800,
    variants: [
      { id: 'v-013-wg', name: '18k White Gold', metalType: 'white-gold', price: 1800, inStock: true, sku: 'WHP-EAR-WG-HOOP' },
      { id: 'v-013-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 1800, inStock: true, sku: 'WHP-EAR-YG-HOOP' },
    ],
    images: [
      { id: 'img-013-1', url: 'https://images.unsplash.com/photo-1554726673-d178b7cac17a?w=800&h=1000&fit=crop&q=80', alt: 'Sotto Voce Hoops front view', type: 'main' },
      { id: 'img-013-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Sotto Voce Hoops detail', type: 'detail' },
    ],
    materials: ['18k White Gold', 'Hinged click-top closure'],
    dimensions: '28mm × 22mm oval profile',
    weight: '5.6g per pair',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Linen pouch in ivory gift box',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: false,
    sortOrder: 3,
    sport: 'pickleball',
  },
  {
    id: 'prod-014',
    slug: 'whisper-thread-bracelet',
    name: 'Silk Thread Bracelet',
    subtitle: 'Rose Gold',
    storySnippet: 'Barely there. Always felt.',
    description:
      'A hair-fine chain bracelet in 18k rose gold — so delicate it catches light like a thread of silk wrapped around the wrist.',
    category: 'bracelet',
    collection: 'whisper',
    labels: ['new'],
    price: 680,
    variants: [
      { id: 'v-014-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 680, inStock: true, sku: 'WHP-BRC-RG-18K' },
      { id: 'v-014-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 680, inStock: true, sku: 'WHP-BRC-YG-18K' },
    ],
    images: [
      { id: 'img-014-1', url: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=800&h=1000&fit=crop&q=80', alt: 'Silk Thread Bracelet', type: 'main' },
    ],
    materials: ['18k Rose Gold', 'Lobster clasp'],
    dimensions: '7-inch length / 0.8mm width',
    weight: '1.2g',
    finish: 'High polish',
    isCustomizable: false,
    packaging: 'Linen pouch in ivory gift box',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '3–5 business days',
    featured: true,
    sortOrder: 4,
    sport: 'pickleball',
  },
  {
    id: 'prod-015',
    slug: 'whisper-signet-ring',
    name: 'Initials Ring',
    subtitle: 'Sterling Silver',
    storySnippet: 'Your name, in a language only gold understands.',
    description:
      'A slender signet ring in sterling silver with an 18k gold bezel — designed for a single engraved initial, worn as a personal talisman.',
    category: 'ring',
    collection: 'whisper',
    labels: ['custom'],
    price: 520,
    variants: [
      { id: 'v-015-ss', name: 'Sterling Silver / Gold Bezel', metalType: 'sterling-silver', price: 520, inStock: true, sku: 'WHP-RNG-SS-GLD' },
    ],
    images: [
      { id: 'img-015-1', url: 'https://images.unsplash.com/photo-1627293501081-a1f856f447b4?w=800&h=1000&fit=crop&q=80', alt: 'Initials Ring front view', type: 'main' },
    ],
    materials: ['Sterling Silver', '18k Gold bezel'],
    dimensions: 'Band width: 4mm',
    finish: 'Satin / polished bezel',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-015', type: 'engraving', label: 'Initial', required: true, maxLength: 1, placeholder: 'A' },
      {
        id: 'co-size-015', type: 'size', label: 'Ring Size', required: true,
        choices: ['4','4.5','5','5.5','6','6.5','7','7.5','8','8.5','9','9.5','10'].map(s => ({
          id: `size-${s}`, label: s, value: s, priceModifier: 0,
        })),
      },
    ],
    packaging: 'Linen pouch in ivory gift box',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: false,
    sortOrder: 5,
    sport: 'pickleball',
  },

  // ── CHRONICLE COLLECTION ($2,000–$7,000) ─────────────────────────────────
  {
    id: 'prod-003',
    slug: 'chronicle-paddle-ring',
    name: 'Turning Point Ring',
    subtitle: 'Black Rhodium & Yellow Gold',
    storySnippet: 'The chapter where everything changed.',
    description:
      'A bold black rhodium band with a micro-paddle silhouette in 18k gold, set against a brushed matte field — a ring that marks a turning point.',
    category: 'ring',
    collection: 'chronicle',
    labels: ['new', 'limited'],
    price: 3400,
    variants: [
      { id: 'v-003-b', name: 'Black Rhodium / Yellow Gold', metalType: 'black-gold', price: 3400, inStock: true, sku: 'CHR-RING-BR-YG' },
      { id: 'v-003-s', name: 'Sterling Silver / Yellow Gold', metalType: 'sterling-silver', price: 2200, inStock: false, sku: 'CHR-RING-SS-YG' },
    ],
    images: [
      { id: 'img-003-1', url: 'https://images.unsplash.com/photo-1627293501081-a1f856f447b4?w=800&h=1000&fit=crop&q=80', alt: 'Turning Point Ring top view', type: 'main' },
      { id: 'img-003-2', url: 'https://images.unsplash.com/photo-1677316734745-057038106f80?w=800&h=1000&fit=crop&q=80', alt: 'Turning Point Ring side view', type: 'detail' },
    ],
    materials: ['18k Yellow Gold', 'Black Rhodium Plating'],
    dimensions: 'Band width: 8mm',
    finish: 'Brushed matte / polished inlay',
    isCustomizable: true,
    customOptions: [
      {
        id: 'co-size', type: 'size', label: 'Ring Size', required: true,
        choices: ['4','4.5','5','5.5','6','6.5','7','7.5','8','8.5','9','9.5','10'].map(s => ({
          id: `size-${s}`, label: s, value: s, priceModifier: 0,
        })),
      },
    ],
    packaging: 'Matte black ring box with gold interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: true,
    sortOrder: 6,
    sport: 'pickleball',
  },
  {
    id: 'prod-006',
    slug: 'chronicle-chain-pendant',
    name: 'Chapter Pendant',
    subtitle: '18k Gold',
    storySnippet: 'Every link forged from a memory worth keeping.',
    description:
      'A sculptural pendant suspended from an artisan-forged chain — each link hand-finished in 18k yellow gold, designed to move with effortless weight and quiet authority.',
    longDescription:
      'The Chapter Pendant embodies restrained opulence. The pendant itself is a polished gold disc inscribed with the PIQUÉ emblem, while the chain features individually soldered oval links with alternating satin and polish finishes. The clasp is concealed within the final link for an unbroken visual line. A piece that speaks to permanence.',
    category: 'pendant',
    collection: 'chronicle',
    labels: ['new'],
    price: 3200,
    variants: [
      { id: 'v-006-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 3200, inStock: true, sku: 'CHR-PEN-YG-18K' },
      { id: 'v-006-wg', name: '18k White Gold', metalType: 'white-gold', price: 3400, inStock: true, sku: 'CHR-PEN-WG-18K' },
    ],
    images: [
      { id: 'img-006-1', url: 'https://images.unsplash.com/photo-1596564088008-74344b4ae9af?w=800&h=1000&fit=crop&q=80', alt: 'Chapter Pendant front view', type: 'main' },
      { id: 'img-006-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Chapter Pendant detail', type: 'detail' },
    ],
    materials: ['18k Solid Gold', 'Hand-soldered chain links'],
    dimensions: '20mm pendant / 22-inch chain',
    weight: '11.6g',
    finish: 'Alternating satin and high polish',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-006', type: 'engraving', label: 'Rear Engraving', required: false, maxLength: 15, placeholder: 'Initials or date' },
    ],
    packaging: 'Black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: true,
    sortOrder: 7,
    sport: 'pickleball',
  },
  {
    id: 'prod-007',
    slug: 'chronicle-medallion',
    name: 'Milestone Medallion',
    subtitle: 'White Gold & Emerald',
    storySnippet: 'A mark of mastery, worn at the throat.',
    description:
      'A commanding medallion in 18k white gold, centered with a vivid natural emerald — a wearable emblem of mastery and milestones reached.',
    longDescription:
      'The Milestone Medallion features a 0.4ct natural Colombian emerald set in a bezel of polished white gold. The medallion face carries a micro-engraved court pattern radiating from the center stone. Suspended from a 20-inch wheat chain with a secure lobster clasp. Limited to 30 pieces worldwide.',
    category: 'pendant',
    collection: 'chronicle',
    labels: ['limited'],
    price: 4500,
    variants: [
      { id: 'v-007-wg', name: '18k White Gold / Emerald', metalType: 'white-gold', price: 4500, inStock: true, sku: 'CHR-MED-WG-EM' },
      { id: 'v-007-yg', name: '18k Yellow Gold / Emerald', metalType: 'yellow-gold', price: 4500, inStock: true, sku: 'CHR-MED-YG-EM' },
    ],
    images: [
      { id: 'img-007-1', url: 'https://images.unsplash.com/photo-1598009632415-1b42a2c686b6?w=800&h=1000&fit=crop&q=80', alt: 'Milestone Medallion front view', type: 'main' },
      { id: 'img-007-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Milestone Medallion detail', type: 'detail' },
    ],
    materials: ['18k White Gold', '0.4ct Natural Colombian Emerald'],
    dimensions: '24mm diameter / 20-inch chain',
    weight: '13.2g',
    finish: 'High polish with micro-engraved face',
    stoneType: 'Natural Colombian Emerald',
    isCustomizable: false,
    packaging: 'Black lacquer box with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 8,
    sport: 'pickleball',
  },
  {
    id: 'prod-008',
    slug: 'chronicle-statement-pendant',
    name: 'Shadow Verse Pendant',
    subtitle: 'Black Rhodium',
    storySnippet: 'For the chapters written in darkness and gold.',
    description:
      'Our darkest pendant — black rhodium over 18k gold, with a matte-finish surface that absorbs light and commands the room in silence.',
    longDescription:
      'The Shadow Verse Pendant pushes the boundary of what fine jewelry can be. A heavy gold core is plated in black rhodium for an obsidian-like finish, then selectively hand-polished to reveal gold accents along the edges. The result is a pendant that appears to float in shadow.',
    category: 'pendant',
    collection: 'chronicle',
    labels: ['exclusive'],
    price: 3800,
    variants: [
      { id: 'v-008-br', name: 'Black Rhodium / 18k Gold', metalType: 'black-gold', price: 3800, inStock: true, sku: 'CHR-PEN-BR-18K' },
      { id: 'v-008-yg', name: '18k Yellow Gold (unplated)', metalType: 'yellow-gold', price: 3500, inStock: true, sku: 'CHR-PEN-YG-18K' },
    ],
    images: [
      { id: 'img-008-1', url: 'https://images.unsplash.com/photo-1601045616457-a587336a68c7?w=800&h=1000&fit=crop&q=80', alt: 'Shadow Verse Pendant front view', type: 'main' },
      { id: 'img-008-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Shadow Verse Pendant detail', type: 'detail' },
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
    sortOrder: 9,
    sport: 'pickleball',
  },
  {
    id: 'prod-009',
    slug: 'chronicle-chain-bracelet',
    name: 'Epoch Bracelet',
    subtitle: '18k Yellow Gold',
    storySnippet: 'Twelve links. One defining era.',
    description:
      'A bold link bracelet in solid 18k yellow gold — each oversized link hand-polished to a mirror finish, connected by concealed pin joints for fluid movement.',
    longDescription:
      'The Epoch Bracelet is engineered for presence. Twelve oversized rectangular links sit flush on the wrist, connected by internal pin mechanisms that allow natural articulation without visible hardware. The clasp is integrated into the final link, maintaining the unbroken chain aesthetic.',
    category: 'bracelet',
    collection: 'chronicle',
    labels: ['bestseller'],
    price: 4200,
    variants: [
      { id: 'v-009-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 4200, inStock: true, sku: 'CHR-BRC-YG-18K' },
      { id: 'v-009-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 4200, inStock: true, sku: 'CHR-BRC-RG-18K' },
    ],
    images: [
      { id: 'img-009-1', url: 'https://images.unsplash.com/photo-1721807550979-6e662d370e92?w=800&h=1000&fit=crop&q=80', alt: 'Epoch Bracelet front view', type: 'main' },
      { id: 'img-009-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Epoch Bracelet detail', type: 'detail' },
    ],
    materials: ['18k Solid Yellow Gold', 'Internal pin joint mechanism'],
    dimensions: '7.5-inch length / 10mm width',
    weight: '28.6g',
    finish: 'Mirror polish',
    isCustomizable: false,
    packaging: 'Black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: true,
    sortOrder: 10,
    sport: 'pickleball',
  },
  {
    id: 'prod-011',
    slug: 'chronicle-link-bracelet',
    name: 'Memoir Bracelet',
    subtitle: 'Rose Gold',
    storySnippet: 'Layers of warmth. The story your wrist tells.',
    description:
      'An elegant bracelet in 18k rose gold — delicate oval links with a warm blush tone, designed to layer or stand alone with understated confidence.',
    longDescription:
      'The Memoir Bracelet is crafted in 18k rose gold, each oval link individually shaped and polished before being hand-assembled. The warm rose hue flatters every skin tone. Features an adjustable toggle clasp for a custom fit.',
    category: 'bracelet',
    collection: 'chronicle',
    labels: ['new'],
    price: 3600,
    variants: [
      { id: 'v-011-rg', name: '18k Rose Gold', metalType: 'rose-gold', price: 3600, inStock: true, sku: 'CHR-BRC-RG-18K' },
      { id: 'v-011-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 3600, inStock: true, sku: 'CHR-BRC-YG-18K' },
    ],
    images: [
      { id: 'img-011-1', url: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=800&h=1000&fit=crop&q=80', alt: 'Memoir Bracelet front view', type: 'main' },
      { id: 'img-011-2', url: 'https://images.unsplash.com/photo-1677045419454-e8b201856472?w=800&h=1000&fit=crop&q=80', alt: 'Memoir Bracelet detail', type: 'detail' },
    ],
    materials: ['18k Rose Gold', 'Toggle clasp mechanism'],
    dimensions: '7-inch length / 6mm width',
    weight: '14.2g',
    finish: 'Satin polish with rose gold warmth',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng-011', type: 'engraving', label: 'Clasp Engraving', required: false, maxLength: 10, placeholder: 'Initials' },
    ],
    packaging: 'Black lacquer box with suede interior',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: false,
    sortOrder: 11,
    sport: 'pickleball',
  },
  {
    id: 'prod-012',
    slug: 'chronicle-drop-earrings',
    name: 'Passage Earrings',
    subtitle: '18k Gold & Diamonds',
    storySnippet: 'Movement and light, captured in a single drop.',
    description:
      'Elongated drop earrings in 18k yellow gold, each terminating in a pavé-set diamond sphere — movement and light captured in miniature.',
    longDescription:
      'The Passage Earrings feature a slender gold bar that transitions into a freely suspended diamond-encrusted sphere. Each sphere is set with 24 round brilliant diamonds totaling 0.3ct per earring. These earrings catch and scatter light with every movement.',
    category: 'earrings',
    collection: 'chronicle',
    labels: ['new'],
    price: 2400,
    variants: [
      { id: 'v-012-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 2400, inStock: true, sku: 'CHR-EAR-YG-DIA' },
      { id: 'v-012-wg', name: '18k White Gold / Diamonds', metalType: 'white-gold', price: 2400, inStock: true, sku: 'CHR-EAR-WG-DIA' },
    ],
    images: [
      { id: 'img-012-1', url: 'https://images.unsplash.com/photo-1731441326210-bfcb6595e93a?w=800&h=1000&fit=crop&q=80', alt: 'Passage Earrings front view', type: 'main' },
      { id: 'img-012-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Passage Earrings detail', type: 'detail' },
    ],
    materials: ['18k Yellow Gold', '0.6ct total VS2 Round Brilliant Diamonds'],
    dimensions: '42mm drop length / 8mm sphere',
    weight: '4.8g per pair',
    finish: 'High polish with pavé diamond spheres',
    stoneType: 'VS2 Round Brilliant Diamonds',
    isCustomizable: false,
    packaging: 'Black lacquer box with suede cushion',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '5–7 business days',
    featured: true,
    sortOrder: 12,
    sport: 'pickleball',
  },
  {
    id: 'prod-016',
    slug: 'chronicle-heritage-set',
    name: 'Heritage Set',
    subtitle: '18k Yellow Gold',
    storySnippet: 'Pendant and studs, united by a single story.',
    description:
      'A curated pairing of the Chapter Pendant and a pair of matching gold studs — designed to be worn together as a complete narrative.',
    category: 'set',
    collection: 'chronicle',
    labels: ['exclusive'],
    price: 4200,
    variants: [
      { id: 'v-016-yg', name: '18k Yellow Gold Set', metalType: 'yellow-gold', price: 4200, inStock: true, sku: 'CHR-SET-YG-18K' },
    ],
    images: [
      { id: 'img-016-1', url: 'https://images.unsplash.com/photo-1596564088008-74344b4ae9af?w=800&h=1000&fit=crop&q=80', alt: 'Heritage Set overview', type: 'main' },
    ],
    materials: ['18k Solid Yellow Gold'],
    finish: 'High polish / Satin combination',
    isCustomizable: false,
    packaging: 'Collector\'s presentation box with dual compartments',
    warranty: '2-year craftsmanship warranty',
    shippingDays: '7–10 business days',
    featured: false,
    sortOrder: 13,
    sport: 'pickleball',
  },

  // ── ODYSSEY COLLECTION ($7,000–$15,000) ──────────────────────────────────
  {
    id: 'prod-002',
    slug: 'odyssey-tennis-bracelet',
    name: 'Constellation Bracelet',
    subtitle: 'White Gold & Diamonds',
    storySnippet: 'Forty stars aligned for a single wrist.',
    description:
      'A classic tennis bracelet reimagined as a celestial arc — 18k white gold set with VS-clarity round brilliants, each stone individually prong-set by hand.',
    longDescription:
      'The Constellation Bracelet brings the heritage of fine jewelry to its apex. Forty VS2-clarity round brilliant diamonds — each 0.05ct — are prong-set along a supple white gold link chain. The clasp features a secure box mechanism with concealed release.',
    category: 'bracelet',
    collection: 'odyssey',
    labels: ['limited', 'exclusive'],
    price: 8500,
    variants: [
      { id: 'v-002-wg', name: '18k White Gold', metalType: 'white-gold', price: 8500, inStock: true, sku: 'ODY-BRC-WG-18K' },
      { id: 'v-002-yg', name: '18k Yellow Gold', metalType: 'yellow-gold', price: 8500, inStock: true, sku: 'ODY-BRC-YG-18K' },
    ],
    images: [
      { id: 'img-002-1', url: 'https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=800&h=1000&fit=crop&q=80', alt: 'Constellation Bracelet front view', type: 'main' },
      { id: 'img-002-2', url: 'https://images.unsplash.com/photo-1721807550979-6e662d370e92?w=800&h=1000&fit=crop&q=80', alt: 'Constellation Bracelet diamond detail', type: 'detail' },
      { id: 'img-002-3', url: 'https://images.unsplash.com/photo-1680068098899-a3b07db6c402?w=800&h=1000&fit=crop&q=80', alt: 'Constellation Bracelet on wrist', type: 'scale' },
    ],
    materials: ['18k White Gold', '2.0ct total VS2 Diamonds'],
    dimensions: '7-inch length / 4mm width',
    weight: '12.4g',
    finish: 'High polish',
    stoneType: 'VS2 Round Brilliant Diamonds',
    isCustomizable: false,
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 14,
    sport: 'pickleball',
  },
  {
    id: 'prod-004',
    slug: 'odyssey-crown-pendant',
    name: 'Sovereign Pendant',
    subtitle: '18k Gold & Diamonds',
    storySnippet: 'The final word in gold and diamond. A legacy, worn.',
    description:
      'The ultimate achievement piece. A crown motif in 18k gold, pavé-set with 0.85ct of VS-clarity diamonds across every surface.',
    category: 'pendant',
    collection: 'odyssey',
    labels: ['limited', 'exclusive'],
    price: 9800,
    variants: [
      { id: 'v-004-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 9800, inStock: true, sku: 'ODY-PEN-YG-DIA' },
    ],
    images: [
      { id: 'img-004-1', url: 'https://images.unsplash.com/photo-1715000235141-ec050da3d027?w=800&h=1000&fit=crop&q=80', alt: 'Sovereign Pendant front view', type: 'main' },
      { id: 'img-004-2', url: 'https://images.unsplash.com/photo-1702721024378-18faa83a3b40?w=800&h=1000&fit=crop&q=80', alt: 'Sovereign Pendant diamond detail', type: 'detail' },
    ],
    materials: ['18k Solid Yellow Gold', '0.85ct VS1 Pavé Diamonds'],
    dimensions: '22mm × 20mm',
    weight: '14.8g',
    finish: 'High polish with pavé diamond surface',
    stoneType: 'VS1 Round Brilliant Diamonds',
    isCustomizable: true,
    customOptions: [
      { id: 'co-eng2', type: 'engraving', label: 'Legacy Engraving', required: false, maxLength: 30, placeholder: 'Event, year, or legacy' },
    ],
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '10–14 business days',
    featured: true,
    sortOrder: 15,
    sport: 'pickleball',
  },
  {
    id: 'prod-010',
    slug: 'odyssey-diamond-bangle',
    name: 'Horizon Bangle',
    subtitle: 'White Gold & Diamonds',
    storySnippet: 'A full circle of brilliance. No beginning. No end.',
    description:
      'A rigid bangle in 18k white gold, channel-set with 1.5 carats of VS-clarity diamonds in a continuous band of brilliance.',
    longDescription:
      'The Horizon Bangle represents the pinnacle of our bracelet craft. Sixty round brilliant diamonds are channel-set into a seamless white gold track that wraps the entire circumference. The bangle opens via a hidden hinge and secures with a double-safety clasp. Limited to 25 pieces.',
    category: 'bracelet',
    collection: 'odyssey',
    labels: ['limited', 'exclusive'],
    price: 8900,
    variants: [
      { id: 'v-010-wg', name: '18k White Gold / Diamonds', metalType: 'white-gold', price: 8900, inStock: true, sku: 'ODY-BNG-WG-DIA' },
      { id: 'v-010-yg', name: '18k Yellow Gold / Diamonds', metalType: 'yellow-gold', price: 8900, inStock: true, sku: 'ODY-BNG-YG-DIA' },
    ],
    images: [
      { id: 'img-010-1', url: 'https://images.unsplash.com/photo-1680068098899-a3b07db6c402?w=800&h=1000&fit=crop&q=80', alt: 'Horizon Bangle front view', type: 'main' },
      { id: 'img-010-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Horizon Bangle detail', type: 'detail' },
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
    sortOrder: 16,
    sport: 'pickleball',
  },
  {
    id: 'prod-017',
    slug: 'odyssey-chandelier-earrings',
    name: 'Aurora Earrings',
    subtitle: '18k Gold, Diamonds & Sapphires',
    storySnippet: 'Light falls differently when you wear your destiny.',
    description:
      'Chandelier drop earrings in 18k white gold, cascading with VS-clarity diamonds and natural blue sapphires — a once-in-a-lifetime statement.',
    category: 'earrings',
    collection: 'odyssey',
    labels: ['limited', 'exclusive'],
    price: 12500,
    variants: [
      { id: 'v-017-wg', name: '18k White Gold / Diamonds & Sapphires', metalType: 'white-gold', price: 12500, inStock: true, sku: 'ODY-EAR-WG-DIA-SAP' },
    ],
    images: [
      { id: 'img-017-1', url: 'https://images.unsplash.com/photo-1731441326210-bfcb6595e93a?w=800&h=1000&fit=crop&q=80', alt: 'Aurora Earrings front view', type: 'main' },
      { id: 'img-017-2', url: 'https://images.unsplash.com/photo-1662434923031-b9bf1b6c10e2?w=800&h=1000&fit=crop&q=80', alt: 'Aurora Earrings detail', type: 'detail' },
    ],
    materials: ['18k White Gold', '1.2ct VS1 Diamonds', '0.8ct Natural Blue Sapphires'],
    dimensions: '58mm drop length',
    weight: '8.6g per pair',
    finish: 'High polish with pavé and bezel settings',
    stoneType: 'VS1 Diamonds & Natural Blue Sapphires',
    isCustomizable: false,
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '14–21 business days',
    featured: true,
    sortOrder: 17,
    sport: 'pickleball',
  },
  {
    id: 'prod-018',
    slug: 'odyssey-sovereign-ring',
    name: 'Sovereign Ring',
    subtitle: '18k Gold & Diamond Pavé',
    storySnippet: 'The ring that crowns the journey.',
    description:
      'A monumental ring in solid 18k gold, the crown surface fully pavé-set with VS-clarity diamonds. A coronation for the hand that wears it.',
    category: 'ring',
    collection: 'odyssey',
    labels: ['limited'],
    price: 11200,
    variants: [
      { id: 'v-018-yg', name: '18k Yellow Gold / Diamond Pavé', metalType: 'yellow-gold', price: 11200, inStock: true, sku: 'ODY-RNG-YG-DIA' },
      { id: 'v-018-wg', name: '18k White Gold / Diamond Pavé', metalType: 'white-gold', price: 11200, inStock: true, sku: 'ODY-RNG-WG-DIA' },
    ],
    images: [
      { id: 'img-018-1', url: 'https://images.unsplash.com/photo-1627293501081-a1f856f447b4?w=800&h=1000&fit=crop&q=80', alt: 'Sovereign Ring front view', type: 'main' },
      { id: 'img-018-2', url: 'https://images.unsplash.com/photo-1677316734745-057038106f80?w=800&h=1000&fit=crop&q=80', alt: 'Sovereign Ring detail', type: 'detail' },
    ],
    materials: ['18k Solid Gold', '1.6ct VS1 Pavé Diamonds'],
    dimensions: 'Crown width: 12mm',
    weight: '18.4g',
    finish: 'High polish with full pavé crown',
    stoneType: 'VS1 Round Brilliant Diamonds',
    isCustomizable: true,
    customOptions: [
      {
        id: 'co-size-018', type: 'size', label: 'Ring Size', required: true,
        choices: ['4','4.5','5','5.5','6','6.5','7','7.5','8','8.5','9','9.5','10'].map(s => ({
          id: `size-${s}`, label: s, value: s, priceModifier: 0,
        })),
      },
    ],
    packaging: 'Bespoke presentation chest with certificate of authenticity',
    warranty: 'Lifetime craftsmanship warranty',
    shippingDays: '14–21 business days',
    featured: false,
    sortOrder: 18,
    sport: 'pickleball',
  },
]

// ─── Drops ──────────────────────────────────────────────────────────────────

export const drops: Drop[] = [
  {
    id: 'drop-001',
    name: 'Whisper Drop I',
    subtitle: 'The inaugural release.',
    description:
      'The First Light Pendant in 18k yellow gold — our first limited drop, designed to mark the beginning of something intimate and lasting.',
    coverImage: 'https://images.unsplash.com/photo-1598009632415-1b42a2c686b6?w=800&h=1000&fit=crop&q=80',
    launchDate: '2025-03-15T12:00:00Z',
    totalPieces: 50,
    piecesRemaining: 23,
    price: 850,
    productIds: ['prod-001'],
    isLive: true,
    isUpcoming: false,
    isSoldOut: false,
    memberOnly: false,
  },
  {
    id: 'drop-002',
    name: 'Odyssey Series — Members Only',
    subtitle: 'Legacy tier exclusive.',
    description:
      'Twenty-five Sovereign Pendants, available exclusively to Legacy and Signature members before public release.',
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
    name: 'Chronicle Launch',
    subtitle: 'Spring chapters.',
    description:
      'The complete Chronicle collection — milestones rendered in gold and intention. No limit on quantity, but built individually to order.',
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
      'I wore the First Light Pendant to every match of my tournament run. When I held the trophy, I was already wearing my story. That\'s what this brand does — it makes the moment feel inevitable.',
    author: 'Serena M.',
    title: 'National Champion, 5.0 Pro',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'First Light Pendant',
  },
  {
    id: 'test-002',
    quote:
      'I\'ve bought pieces from Cartier and Tiffany. This is different — it\'s made for me and my story. The Constellation Bracelet is the most thoughtful piece of jewelry I own.',
    author: 'James R.',
    title: 'Collector & Competitive Player',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'Constellation Bracelet',
  },
  {
    id: 'test-003',
    quote:
      'My husband had the Sovereign Pendant engraved with our championship year. He received more compliments on that piece than any jewelry he\'s ever owned. The craftsmanship is extraordinary.',
    author: 'Caroline H.',
    title: 'Gift Buyer',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&q=80',
    rating: 5,
    verified: true,
    productName: 'Sovereign Pendant',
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
