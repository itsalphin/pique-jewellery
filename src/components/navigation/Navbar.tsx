'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, User, X, Menu, ChevronDown } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { navigation } from '@/lib/data'
import type { NavItem } from '@/lib/types'

const menuId = (label: string) => `menu-${label.toLowerCase()}`
const slide = { duration: 0.4, ease: [0.25, 0, 0, 1] }

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartCount] = useState(2)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const panelRefs = useRef<Map<string, HTMLDivElement>>(new Map())
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map())
  const toggleRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const openedByHover = useRef(false)
  const [menuHeight, setMenuHeight] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    if (activeMenu && isMenuOpen) {
      const panel = panelRefs.current.get(activeMenu)
      if (panel) {
        setMenuHeight(panel.scrollHeight)
      }
    }
  }, [activeMenu, isMenuOpen])

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const openMenu = useCallback((label: string) => {
    cancelClose()
    setActiveMenu(label)
    setIsMenuOpen(true)
  }, [cancelClose])

  const closeNow = useCallback(() => {
    cancelClose()
    setIsMenuOpen(false)
    closeTimeoutRef.current = setTimeout(() => setActiveMenu(null), 400)
  }, [cancelClose])

  // The mouse gets a short delay, so moving from the menu bar to the menu doesn't close it
  const closeMenu = useCallback(() => {
    cancelClose()
    closeTimeoutRef.current = setTimeout(closeNow, 120)
  }, [cancelClose, closeNow])

  const handleNavEnter = useCallback((label: string) => {
    if (navigation.find(n => n.label === label)?.children) {
      openedByHover.current = true
      openMenu(label)
    } else {
      closeMenu()
    }
  }, [openMenu, closeMenu])

  // The small arrow button: keyboard, touch and screen reader users open the menu with it
  const toggleMenu = (label: string) => {
    const isThisOpen = isMenuOpen && activeMenu === label
    if (isThisOpen && !openedByHover.current) {
      closeNow()
    } else {
      openedByHover.current = false
      openMenu(label)
    }
  }

  // Close the menu after a page change, on Escape, and on a tap outside the header
  useEffect(() => {
    closeNow()
  }, [pathname, closeNow])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const focusWasInside = activeMenu && panelRefs.current.get(activeMenu)?.contains(document.activeElement)
      if (focusWasInside) toggleRefs.current.get(activeMenu)?.focus()
      closeNow()
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeNow()
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isMenuOpen, activeMenu, closeNow])

  // The big menus sit after the whole menu bar in the page, so Tab is steered:
  // arrow button -> the links in its menu -> the next item in the menu bar
  const handleToggleTab = (e: React.KeyboardEvent, label: string) => {
    if (e.key !== 'Tab' || e.shiftKey || !isMenuOpen || activeMenu !== label) return
    const firstLink = panelRefs.current.get(label)?.querySelector('a')
    if (firstLink) {
      e.preventDefault()
      firstLink.focus()
    }
  }

  const handlePanelTab = (e: React.KeyboardEvent<HTMLDivElement>, label: string) => {
    if (e.key !== 'Tab') return
    const links = e.currentTarget.querySelectorAll('a')
    if (e.shiftKey && document.activeElement === links[0]) {
      e.preventDefault()
      toggleRefs.current.get(label)?.focus()
    } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
      const next = navigation[navigation.findIndex(n => n.label === label) + 1]
      const nextLink = next && linkRefs.current.get(next.label)
      closeNow()
      if (nextLink) {
        e.preventDefault()
        nextLink.focus()
      }
    }
  }

  return (
    <>
      <header ref={headerRef} className="absolute top-0 left-0 right-0 z-50">

        {/* Announcement Bar */}
        <div className="bg-gold text-black text-center py-2 px-4">
          <p className="font-sans text-[0.6rem] tracking-luxury uppercase">
            Whisper Drop — 23 pieces remaining&nbsp;&nbsp;·&nbsp;&nbsp;
            <Link href="/drops" className="underline underline-offset-2 hover:opacity-70 transition-opacity">
              Shop Now
            </Link>
          </p>
        </div>

        {/* Navbar area */}
        <div className="bg-black/90 backdrop-blur-sm border-b border-white/5">
          <div className="container-luxury grid grid-cols-3 items-center h-16 md:h-20">

            {/* Left — mobile menu button */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 -ml-2"
                aria-label="Open menu"
                aria-haspopup="dialog"
              >
                <Menu aria-hidden="true" size={20} className="text-ivory" />
              </button>
            </div>

            {/* Center — Logo */}
            <Link
              href="/"
              className="justify-self-center font-serif font-light tracking-brand text-4xl min-[380px]:text-5xl md:text-6xl leading-none text-ivory"
            >
              PIQUÉ
            </Link>

            {/* Right — icons */}
            <div className="flex items-center justify-end gap-4 md:gap-5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-1 text-ivory/80 hover:text-gold transition-colors duration-300"
                aria-label="Search"
                aria-haspopup="dialog"
              >
                <Search aria-hidden="true" size={18} strokeWidth={1.5} />
              </button>

              <Link
                href="/account"
                className="hidden md:block p-1 text-ivory/80 hover:text-gold transition-colors duration-300"
                aria-label="Account"
              >
                <User aria-hidden="true" size={18} strokeWidth={1.5} />
              </Link>

              <Link
                href="/cart"
                className="relative p-1 text-ivory/80 hover:text-gold transition-colors duration-300"
                aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              >
                <ShoppingBag aria-hidden="true" size={18} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-black text-[0.5rem] font-medium rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Desktop navigation */}
          <nav
            aria-label="Main"
            className="hidden md:block"
            onPointerLeave={(e) => e.pointerType === 'mouse' && closeMenu()}
          >
            <ul className="flex items-center justify-center gap-5 lg:gap-7 pb-3">
              {navigation.map((item) => {
                const isOpen = isMenuOpen && activeMenu === item.label
                return (
                  <li
                    key={item.label}
                    className="relative flex items-center gap-1"
                    onPointerEnter={(e) => e.pointerType === 'mouse' && handleNavEnter(item.label)}
                  >
                    <Link
                      ref={(el) => { if (el) linkRefs.current.set(item.label, el) }}
                      href={item.href}
                      className={clsx('nav-link', isOpen && 'active')}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        ref={(el) => { if (el) toggleRefs.current.set(item.label, el) }}
                        onClick={() => toggleMenu(item.label)}
                        onKeyDown={(e) => handleToggleTab(e, item.label)}
                        aria-expanded={isOpen}
                        aria-controls={menuId(item.label)}
                        aria-label={`${item.label} menu`}
                        className={clsx(
                          'relative -top-[3px] p-[7px] -m-[7px] transition-colors duration-300 hover:text-gold',
                          isOpen ? 'text-gold' : 'text-ivory'
                        )}
                      >
                        <ChevronDown
                          aria-hidden="true"
                          size={10}
                          className={clsx(
                            'transition-transform duration-500 ease-[cubic-bezier(0.25,0,0,1)]',
                            isOpen && 'rotate-180'
                          )}
                        />
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        {/* Mega Menu */}
        <div
          className="overflow-hidden transition-[height] duration-[400ms] ease-[cubic-bezier(0.25,0,0,1)]"
          style={{ height: isMenuOpen && activeMenu ? menuHeight : 0 }}
          onPointerEnter={cancelClose}
          onPointerLeave={(e) => e.pointerType === 'mouse' && closeMenu()}
        >
          <div className="bg-ivory border-t border-gold/10 relative">
            {navigation.filter(n => n.children).map((item) => (
              <div
                key={item.label}
                id={menuId(item.label)}
                ref={(el) => { if (el) panelRefs.current.set(item.label, el) }}
                onKeyDown={(e) => handlePanelTab(e, item.label)}
                className={clsx(
                  'transition-[opacity,visibility] duration-300 ease-[cubic-bezier(0.25,0,0,1)]',
                  // "invisible" also takes the links of a closed menu out of the Tab order
                  activeMenu === item.label
                    ? 'relative visible opacity-100'
                    : 'absolute top-0 left-0 right-0 invisible opacity-0 pointer-events-none'
                )}
              >
                <MegaMenuPanel item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Backdrop overlay */}
        <div
          className={clsx(
            'fixed inset-0 bg-black/20 transition-opacity duration-500 ease-[cubic-bezier(0.25,0,0,1)] pointer-events-none -z-10',
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
        />
      </header>

      <AnimatePresence>
        {searchOpen && (
          <SearchOverlay onClose={() => setSearchOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu items={navigation} onClose={() => setMobileOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

function MegaMenuPanel({ item }: { item: NavItem }) {
  if (!item.children) return null

  return (
    <div className="container-luxury py-10 grid grid-cols-12 gap-12">
      <div className="col-span-4 xl:col-span-3">
        <p className="label-brand text-charcoal-subtle mb-5">{item.label}</p>
        <ul className="space-y-3">
          {item.children.map((child, i) => (
            <li
              key={child.label}
              className="animate-fade-in"
              style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}
            >
              <Link href={child.href} className="group flex flex-col">
                <span className="font-serif text-lg text-black group-hover:text-gold-deep transition-colors duration-300 ease-[cubic-bezier(0.25,0,0,1)]">
                  {child.label}
                </span>
                {child.description && (
                  <span className="font-sans text-xs text-charcoal-subtle group-hover:text-black mt-0.5 transition-colors duration-300">
                    {child.description}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-4 xl:col-span-5" />

      {item.featured && (
        <div
          className="col-span-4 xl:col-span-4 animate-fade-in"
          style={{ animationDelay: '100ms', animationFillMode: 'both' }}
        >
          <Link href={item.featured.href} className="group block relative overflow-hidden aspect-[3/4]">
            <img
              src={item.featured.imageUrl}
              alt={item.featured.label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0,0,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="label-brand text-gold mb-1">{item.featured.caption}</p>
              <p className="font-serif text-xl text-ivory">{item.featured.label}</p>
            </div>
          </Link>
        </div>
      )}
    </div>
  )
}

// Dialog keeps Tab inside the box, closes it on Escape and puts focus back on the button that opened it
function SearchOverlay({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (q: string) => {
    if (q.trim()) {
      router.push(`/search?q=${encodeURIComponent(q.trim())}`)
      onClose()
    }
  }

  return (
    <Dialog static open onClose={onClose} className="relative z-[100]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 overflow-y-auto bg-black/90 backdrop-blur-sm flex items-center justify-center px-6"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-ivory/60 hover:text-ivory transition-colors"
          aria-label="Close search"
        >
          <X aria-hidden="true" size={24} strokeWidth={1.5} />
        </button>

        <DialogPanel className="w-full max-w-2xl py-20">
          <DialogTitle className="label-brand text-gold/80 mb-10 text-center text-[0.6rem]">Search</DialogTitle>
          <form
            onSubmit={(e) => { e.preventDefault(); handleSearch(searchQuery) }}
            className="relative"
            role="search"
          >
            <input
              autoFocus
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search collections, pieces, metals..."
              aria-label="Search collections, pieces, metals"
              className="w-full bg-transparent border-b border-white/40 focus:border-gold font-sans text-lg md:text-xl text-ivory tracking-wide py-4 pr-12 outline-none placeholder:text-ivory/55 transition-colors duration-500"
            />
            <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-ivory/60 hover:text-gold transition-colors" aria-label="Submit search">
              <Search aria-hidden="true" size={18} strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-12">
            <h3 className="label-brand text-ivory/55 mb-5 text-[0.55rem]">Popular Searches</h3>
            <ul className="flex flex-wrap gap-2">
              {['Whisper Pendant', 'Chronicle Bracelet', 'Odyssey Ring', 'Gold Earrings', 'Gift Under $2000'].map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    onClick={() => handleSearch(term)}
                    className="font-sans text-[0.65rem] text-ivory/60 border border-white/20 px-4 py-2.5 hover:border-gold/40 hover:text-gold transition-all duration-300"
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </DialogPanel>
      </motion.div>
    </Dialog>
  )
}

function MobileMenu({
  items,
  onClose,
}: {
  items: NavItem[]
  onClose: () => void
}) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <Dialog static open onClose={onClose} aria-label="Menu" className="relative z-[100]">
      <DialogPanel
        as={motion.div}
        initial={{ x: '-100%' }}
        animate={{ x: 0, transition: slide }}
        exit={{ x: '-100%', transition: slide }}
        className="fixed inset-0 bg-black flex flex-col"
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
          <Link href="/" onClick={onClose} className="font-serif text-ivory tracking-brand text-xl">
            PIQUÉ
          </Link>
          <button type="button" onClick={onClose} className="p-1 -m-1 text-ivory/60 hover:text-ivory" aria-label="Close menu">
            <X aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-6 py-8 space-y-1">
          {items.map((item) => {
            const isOpen = expanded === item.label
            const listId = `phone-${menuId(item.label)}`
            const rowClass = 'w-full flex items-center justify-between py-4 text-left border-b border-white/10'

            return (
              <div key={item.label}>
                {item.children ? (
                  <button
                    type="button"
                    className={rowClass}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-controls={listId}
                  >
                    <span className="font-serif text-2xl text-ivory">{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      size={16}
                      className={clsx('text-gold transition-transform duration-300', isOpen && 'rotate-180')}
                    />
                  </button>
                ) : (
                  <Link href={item.href} onClick={onClose} className={rowClass}>
                    <span className="font-serif text-2xl text-ivory">{item.label}</span>
                  </Link>
                )}

                <AnimatePresence>
                  {isOpen && item.children && (
                    <motion.div
                      id={listId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="pl-4 py-3 space-y-2">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block py-2 font-sans text-sm text-ivory/65 hover:text-gold transition-colors"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </nav>

        <div className="px-6 py-8 border-t border-white/10 space-y-3">
          <Link href="/account" onClick={onClose} className="block font-sans text-xs text-ivory/60 tracking-luxury uppercase hover:text-gold transition-colors">
            My Account
          </Link>
          <Link href="/story" onClick={onClose} className="block font-sans text-xs text-ivory/60 tracking-luxury uppercase hover:text-gold transition-colors">
            Our Story
          </Link>
        </div>
      </DialogPanel>
    </Dialog>
  )
}
