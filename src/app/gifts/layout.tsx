import type { Metadata } from 'next'
import { type ReactNode } from 'react'

// The page itself runs in the browser, so its title has to come from here
export const metadata: Metadata = { title: 'Gift Guide' }

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
