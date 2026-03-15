'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, SlidersHorizontal, X, ArrowUpDown, Heart } from 'lucide-react'
import { getAllProducts, formatPrice } from '@/lib/data'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Product, ProductCategory, MetalType } from '@/lib/types'

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'newest'

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'pendant', label: 'Pendants' },
  { value: 'bracelet', label: 'Bracelets' },
  { value: 'ring', label: 'Rings' },
  { value: 'earrings', label: 'Earrings' },
]

const METALS: { value: MetalType; label: string }[] = [
  { value: 'yellow-gold', label: 'Yellow Gold' },
  { value: 'white-gold', label: 'White Gold' },
  { value: 'rose-gold', label: 'Rose Gold' },
  { value: 'black-gold', label: 'Black Rhodium' },
]

const PRICE_RANGES = [
  { label: 'Under $2,000', min: 0, max: 2000 },
  { label: '$2,000 – $5,000', min: 2000, max: 5000 },
  { label: '$5,000 – $10,000', min: 5000, max: 10000 },
  { label: 'Over $10,000', min: 10000, max: Infinity },
]

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
]

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const allProducts = getAllProducts()

  // Read from URL params
  const initialQuery = searchParams.get('q') ?? ''
  const initialCategory = searchParams.get('category') as ProductCategory | null
  const initialMetal = searchParams.get('metal') as MetalType | null
  const initialPriceIdx = searchParams.get('price') ? parseInt(searchParams.get('price')!) : null
  const initialSort = (searchParams.get('sort') as SortOption) ?? 'relevance'

  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState<ProductCategory | null>(initialCategory)
  const [metal, setMetal] = useState<MetalType | null>(initialMetal)
  const [priceIdx, setPriceIdx] = useState<number | null>(initialPriceIdx)
  const [sort, setSort] = useState<SortOption>(initialSort)
  const [showFilters, setShowFilters] = useState(false)

  const debouncedQuery = useDebounce(query, 300)

  // Sync URL params
  const updateUrl = useCallback(() => {
    const params = new URLSearchParams()
    if (debouncedQuery) params.set('q', debouncedQuery)
    if (category) params.set('category', category)
    if (metal) params.set('metal', metal)
    if (priceIdx !== null) params.set('price', priceIdx.toString())
    if (sort !== 'relevance') params.set('sort', sort)
    router.replace(`/search?${params.toString()}`, { scroll: false })
  }, [debouncedQuery, category, metal, priceIdx, sort, router])

  useEffect(() => {
    updateUrl()
  }, [updateUrl])

  const results = useMemo(() => {
    let filtered = [...allProducts]

    // Text search
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.materials.some((m) => m.toLowerCase().includes(q))
      )
    }

    // Category filter
    if (category) {
      filtered = filtered.filter((p) => p.category === category)
    }

    // Metal filter
    if (metal) {
      filtered = filtered.filter((p) =>
        p.variants.some((v) => v.metalType === metal)
      )
    }

    // Price filter
    if (priceIdx !== null) {
      const range = PRICE_RANGES[priceIdx]
      if (range) {
        filtered = filtered.filter((p) => p.price >= range.min && p.price < range.max)
      }
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        filtered.sort((a, b) => {
          const aNew = a.labels.includes('new') ? 1 : 0
          const bNew = b.labels.includes('new') ? 1 : 0
          return bNew - aNew
        })
        break
      default:
        // relevance — keep natural order (with query-matched items)
        break
    }

    return filtered
  }, [allProducts, debouncedQuery, category, metal, priceIdx, sort])

  const activeFilterCount = [category, metal, priceIdx !== null ? true : null].filter(Boolean).length

  const clearFilters = () => {
    setCategory(null)
    setMetal(null)
    setPriceIdx(null)
    setSort('relevance')
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="pt-28 md:pt-36 pb-8 border-b border-white/5">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="label-brand text-gold/60 text-[0.6rem] mb-6">Search</p>
            <div className="relative max-w-2xl">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces, collections, metals..."
                autoFocus
                aria-label="Search pieces, collections, metals"
                className="w-full bg-transparent border-b border-white/10 focus:border-gold/40 font-sans text-lg md:text-xl text-ivory tracking-wide py-3 pr-12 outline-none placeholder:text-ivory/15 transition-colors duration-300"
              />
              <Search size={18} className="absolute right-2 top-1/2 -translate-y-1/2 text-ivory/20" strokeWidth={1.5} />
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="container-luxury py-8 md:py-12">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <p className="font-sans text-xs text-ivory/30" aria-live="polite">
              {results.length} {results.length === 1 ? 'result' : 'results'}
              {debouncedQuery && <> for &ldquo;<span className="text-ivory/50">{debouncedQuery}</span>&rdquo;</>}
            </p>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="font-sans text-[0.6rem] text-gold/60 hover:text-gold transition-colors flex items-center gap-1"
              >
                Clear all <X size={10} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Sort results"
                className="appearance-none bg-transparent border border-white/10 text-ivory/50 font-sans text-[0.65rem] tracking-wide pl-3 pr-8 py-2 outline-none focus:border-gold/40 transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-charcoal text-ivory">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ArrowUpDown size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ivory/20 pointer-events-none" />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 border px-3 py-2 font-sans text-[0.65rem] tracking-wide transition-all duration-300 ${
                showFilters || activeFilterCount > 0
                  ? 'border-gold/40 text-gold'
                  : 'border-white/10 text-ivory/40 hover:border-white/30'
              }`}
            >
              <SlidersHorizontal size={12} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-gold text-black text-[0.5rem] flex items-center justify-center font-medium">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 border border-white/5 bg-charcoal/30 mb-10">
            {/* Category */}
            <div>
              <p className="label-brand text-ivory/20 text-[0.5rem] mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(category === cat.value ? null : cat.value)}
                    className={`font-sans text-[0.6rem] px-3 py-1.5 border transition-all duration-200 ${
                      category === cat.value
                        ? 'border-gold text-gold bg-gold/5'
                        : 'border-white/10 text-ivory/30 hover:border-white/20'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal */}
            <div>
              <p className="label-brand text-ivory/20 text-[0.5rem] mb-3">Metal</p>
              <div className="flex flex-wrap gap-2">
                {METALS.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setMetal(metal === m.value ? null : m.value)}
                    className={`font-sans text-[0.6rem] px-3 py-1.5 border transition-all duration-200 ${
                      metal === m.value
                        ? 'border-gold text-gold bg-gold/5'
                        : 'border-white/10 text-ivory/30 hover:border-white/20'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <p className="label-brand text-ivory/20 text-[0.5rem] mb-3">Price Range</p>
              <div className="flex flex-wrap gap-2">
                {PRICE_RANGES.map((range, i) => (
                  <button
                    key={range.label}
                    onClick={() => setPriceIdx(priceIdx === i ? null : i)}
                    className={`font-sans text-[0.6rem] px-3 py-1.5 border transition-all duration-200 ${
                      priceIdx === i
                        ? 'border-gold text-gold bg-gold/5'
                        : 'border-white/10 text-ivory/30 hover:border-white/20'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-ivory mb-3">No results found</p>
            <p className="font-sans text-sm text-ivory/30 mb-8 max-w-sm mx-auto">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </p>
            <Button variant="ghost" size="md" onClick={clearFilters}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative">
      <div className="relative aspect-product overflow-hidden bg-charcoal product-card mb-4">
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt || product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
        />
        <div className="card-overlay" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.labels.slice(0, 2).map((l) => (
            <Badge key={l} label={l} size="xs" />
          ))}
        </div>
        <button
          className="absolute top-3 right-3 z-10 p-1.5 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={13} className="text-ivory" strokeWidth={1.5} />
        </button>
        <div className="quick-view z-10">
          <Button variant="gold" size="sm" href={`/products/${product.slug}`}>
            Quick View
          </Button>
        </div>
      </div>
      <Link href={`/products/${product.slug}`} className="block group/link space-y-1">
        <p className="label-brand text-silver/40 text-[0.55rem] mb-0.5">
          {product.collection.toUpperCase()}
        </p>
        <h3 className="font-serif text-lg text-ivory group-hover/link:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        {product.subtitle && (
          <p className="font-sans text-xs text-silver/40">{product.subtitle}</p>
        )}
        <p className="font-sans text-sm text-ivory pt-1">
          {product.priceRange
            ? `From ${formatPrice(product.priceRange.min)}`
            : formatPrice(product.variants[0]?.price ?? product.price)}
        </p>
      </Link>
    </div>
  )
}
