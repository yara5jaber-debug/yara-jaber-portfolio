'use client'
import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import '@/app/reveal.css'

type RevealTag = 'div' | 'span' | 'li'

type Props = {
  children?: ReactNode
  variant?: 'up' | 'rise' | 'clip' | 'line' // fade-up · text rising from a mask · image wipe · line drawing
  delay?: number // seconds
  className?: string
  as?: RevealTag
}

// Adds data-in="1" the first time the element scrolls into view; the CSS in app/reveal.css does the animation.
// Under prefers-reduced-motion or when IntersectionObserver is unavailable, content is revealed immediately.
export default function Reveal({ children, variant = 'up', delay = 0, className = '', as = 'div' }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      el.dataset.in = '1'
      return
    }
    // 'rise' and 'clip' hide the element itself (masked / clipped), so watch its parent instead: a fully hidden element would never count as visible.
    const target = variant === 'rise' || variant === 'clip' ? (el.parentElement ?? el) : el
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.dataset.in = '1'; io.disconnect() } },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [variant])

  const Tag = as
  return <Tag ref={setRef} className={`reveal reveal-${variant} ${className}`} style={{ '--rd': `${delay}s` } as CSSProperties}>{children}</Tag>
}