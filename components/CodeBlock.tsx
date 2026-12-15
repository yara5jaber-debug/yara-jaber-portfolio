'use client'
import { useEffect, useRef, useState } from 'react'
import { usePrefs } from './PrefsProvider'

export default function CodeBlock({ code }: { code: string }) {
  const { t } = usePrefs()
  const j = t.journalSection
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setState('done') } catch { setState('fail') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2000)
  }

  return (
    <div className="jra-code-wrap">
      <div className="jra-code-bar">
        <span className="kicker">{j.codeLabel}</span>
        <button type="button" className="jra-copy" data-state={state} onClick={copy} aria-label={j.copyCode}>
          {state === 'done' ? j.copied : state === 'fail' ? j.copyFailed : j.copy}
        </button>
        <span className="sr-only" role="status">{state === 'done' ? j.copied : state === 'fail' ? j.copyFailed : ''}</span>
      </div>
      <pre className="jra-code" tabIndex={0} role="region" aria-label={j.codeLabel}><code>{code}</code></pre>
    </div>
  )
}