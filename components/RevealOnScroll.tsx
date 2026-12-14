'use client'

import { useEffect, useRef, useState } from 'react'

// Fades + lifts its children into view when they scroll into the viewport.
// `index` staggers siblings so a grid cascades in rather than popping at once
// (delay resets every 5 items to match the industries grid's widest row).
// Honors prefers-reduced-motion by showing content immediately, no transition.
export default function RevealOnScroll({
  children,
  index = 0,
  className = '',
}: {
  children: React.ReactNode
  index?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: visible ? `${(index % 5) * 90}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}
