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

// Single shared IntersectionObserver for all Reveal elements on the page to minimize observer overhead.
const callbacks = new WeakMap<Element, Set<() => void>>()
let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const set = callbacks.get(entry.target)
          if (set) {
            for (const fn of set) fn()
            callbacks.delete(entry.target)
          }
          sharedObserver?.unobserve(entry.target)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -4% 0px' },
    )
  }
  return sharedObserver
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.in = '1'
      return
    }
    const io = getObserver()
    if (!io) {
      el.dataset.in = '1'
      return
    }
    // 'rise' and 'clip' hide the element itself (masked / clipped), so watch its parent instead: a fully hidden element would never count as visible.
    const target = variant === 'rise' || variant === 'clip' ? (el.parentElement ?? el) : el
    const reveal = () => { el.dataset.in = '1' }
    let set = callbacks.get(target)
    if (!set) {
      set = new Set()
      callbacks.set(target, set)
    }
    set.add(reveal)
    io.observe(target)
    return () => {
      const current = callbacks.get(target)
      if (current) {
        current.delete(reveal)
        if (current.size === 0) {
          callbacks.delete(target)
          io.unobserve(target)
        }
      }
    }
  }, [variant])

  const Tag = as
  return <Tag ref={setRef} className={`reveal reveal-${variant} ${className}`} style={{ '--rd': `${delay}s` } as CSSProperties}>{children}</Tag>
}