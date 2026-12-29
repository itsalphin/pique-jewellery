'use client'

import { MotionConfig } from 'framer-motion'
import { type ReactNode } from 'react'

// Turns off sliding and scaling for people who chose "reduce motion" on their device
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
