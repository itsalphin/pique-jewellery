import type { Product, Collection } from './types'

const BASE_URL = 'https://pique-jewelry.com'

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PIQUÉ',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description: 'Luxury collectible pickleball jewelry crafted in 18k gold.',
    sameAs: [],
  }
}

export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((img) => img.url),
    brand: {
      '@type': 'Brand',
      name: 'PIQUÉ',
    },
    offers: product.variants.map((v) => ({
      '@type': 'Offer',
      name: v.name,
      price: v.price,
      priceCurrency: 'USD',
      availability: v.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      sku: v.sku,
      url: `${BASE_URL}/products/${product.slug}`,
    })),
    material: product.materials.join(', '),
    weight: product.weight
      ? { '@type': 'QuantitativeValue', value: product.weight }
      : undefined,
  }
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.href}`,
    })),
  }
}

export function collectionJsonLd(collection: Collection) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${collection.name} Collection — PIQUÉ`,
    description: collection.description,
    url: `${BASE_URL}/collections/${collection.slug}`,
  }
}
