'use client'

import { useRef, useState } from 'react'
import { usePrefs } from './PrefsProvider'
import '@/app/ask.css'

export default function AskYaraTrigger() {
  const { lang, t: { askSection: copy } } = usePrefs()
  const [Panel, setPanel] = useState<typeof import('./AskYara').default>()
  const [open, setOpen] = useState(false)
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'error'>('idle')
  const trigger = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  async function toggle() {
    if (open) return close()
    if (loadState === 'loading') return
    if (!Panel) {
      setLoadState('loading')
      try {
        const { default: Chat } = await import('./AskYara')
        setPanel(() => Chat)
        setLoadState('idle')
      } catch {
        setLoadState('error')
        return
      }
    }
    setOpen(true)
  }

  return (
    <div className={`ask${lang === 'ar' ? ' ask-ar' : ''}`}>
      {Panel && <Panel open={open} close={close} />}
      <p className="sr-only" role="status">{loadState === 'loading' ? copy.thinking : loadState === 'error' ? copy.error : ''}</p>
      <button ref={trigger} type="button" className="ask-launch" aria-expanded={open} aria-controls={open ? 'ask-panel' : undefined} aria-busy={loadState === 'loading'} onClick={() => void toggle()}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" /></svg>
        <span>{copy.launch}</span>
      </button>
    </div>
  )
}
