'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Signature from './Signature'
import { usePrefs } from './PrefsProvider'

// Plays once per browser session. The boot script in layout.tsx decides play/skip before first paint
// (data-intro on <html>), so there is no flash, and reduced-motion visitors never see it.
export default function SignatureIntro() {
  const { t } = usePrefs()
  const [state, setState] = useState<'idle' | 'leaving' | 'gone'>('idle')
  const finished = useRef(false)
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    document.documentElement.dataset.intro = 'done'
    try { sessionStorage.setItem('yj-intro', '1') } catch {}
    setState('leaving')
    clearTimeout(leaveTimer.current)
    leaveTimer.current = setTimeout(() => setState('gone'), 650)
  }, [])

  useEffect(() => {
    if (document.documentElement.dataset.intro !== 'play') { setState('gone'); return }
    const id = setTimeout(finish, 1950)
    return () => {
      clearTimeout(id)
      clearTimeout(leaveTimer.current)
    }
  }, [finish])

  if (state === 'gone') return null
  return (
    <div className={`intro${state === 'leaving' ? ' intro-leave' : ''}`}>
      <button type="button" className="intro-skip" onClick={finish}>{t.skip}</button>
      <div className="flex flex-col items-center gap-7">
        <span className="intro-mark" dir="ltr">YJ<span className="text-accent">.</span></span>
        <span className="intro-line" aria-hidden="true" />
        <Signature words={['YARA', 'JABER']} variant="intro" size="clamp(56px, 15vw, 168px)" />
      </div>
    </div>
  )
}
