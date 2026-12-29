'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

interface WishlistContextType {
  items: string[] // product IDs
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  toggleItem: (productId: string) => void
  hasItem: (productId: string) => boolean
  count: number
}

const WishlistContext = createContext<WishlistContextType | null>(null)

const STORAGE_KEY = 'pique_wishlist'

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true)
  }, [])

  // Persist to localStorage on change, but not before the saved list has been read
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, loaded])

  const addItem = useCallback((productId: string) => {
    setItems((prev) => (prev.includes(productId) ? prev : [...prev, productId]))
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((id) => id !== productId))
  }, [])

  const toggleItem = useCallback((productId: string) => {
    setItems((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const hasItem = useCallback(
    (productId: string) => items.includes(productId),
    [items]
  )

  return (
    <WishlistContext.Provider
      value={{ items, addItem, removeItem, toggleItem, hasItem, count: items.length }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return ctx
}
