'use client'

import { motion, useInView, type Variants } from 'framer-motion'
import { type ReactNode, useRef, useEffect, useState } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  once?: boolean
}

const directionMap = {
  up:    { y: 20, x: 0 },
  down:  { y: -20, x: 0 },
  left:  { y: 0, x: 20 },
  right: { y: 0, x: -20 },
  fade:  { y: 0, x: 0 },
}

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = 'up',
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, amount: 0.01 })
  const [visible, setVisible] = useState(false)
  const { x, y } = directionMap[direction]

  // Catch elements already in viewport on mount
  useEffect(() => {
    if (isInView) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true)
    }
  }, [isInView])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x, y }}
      animate={visible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={{
        duration: 0.5,
        delay: delay * 0.6,
        ease: [0.25, 0, 0, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Staggered children container
interface StaggerContainerProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
  delay?: number
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
  delay = 0,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.01 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isInView) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true)
    }
  }, [isInView])

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: staggerDelay, delayChildren: delay },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={container}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
}) {
  const { x, y } = directionMap[direction]

  const item: Variants = {
    hidden: { opacity: 0, x, y },
    visible: {
      opacity: 1, x: 0, y: 0,
      transition: { duration: 0.45, ease: [0.25, 0, 0, 1] },
    },
  }

  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  )
}
