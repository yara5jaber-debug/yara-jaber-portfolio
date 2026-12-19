'use client'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { usePrefs } from './PrefsProvider'
import WhatsAppLink from './WhatsAppLink'
import { askYara } from '@/lib/ask'
import { site } from '@/lib/site'
import '@/app/ask.css'

type Msg = { id: number; role: 'you' | 'yara' | 'note'; text: string; mail?: string }

export default function AskYara() {
  const { t, lang } = usePrefs()
  const a = t.askSection
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const seq = useRef(0)
  const launch = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => { if (open) input.current?.focus() }, [open])
  useEffect(() => { const el = log.current; if (el) el.scrollTop = el.scrollHeight }, [msgs, busy])

  const close = () => { setOpen(false); launch.current?.focus() }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close() } }

  const send = async (raw: string) => {
    const question = raw.trim()
    if (!question || busy) return
    setMsgs((m) => [...m, { id: ++seq.current, role: 'you', text: question }])
    setValue('')
    setBusy(true)
    const r = await askYara(question, lang)
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(a.emailSubject)}&body=${encodeURIComponent(question)}`
    const reply: Msg =
      r.status === 'answered'
        ? { id: ++seq.current, role: 'yara', text: r.text }
        : { id: ++seq.current, role: 'note', text: r.status === 'unavailable' ? a.unavailable : r.status === 'limited' ? a.rateLimited : a.error, mail }
    setMsgs((m) => [...m, reply])
    setBusy(false)
  }
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void send(value) }

  return (
    <div className={`ask${lang === 'ar' ? ' ask-ar' : ''}`}>
      {open && (
        <div id="ask-panel" role="dialog" aria-label={a.title} className="ask-panel" onKeyDown={onKey}>
          <div className="ask-head">
            <div>
              <p className="ask-title">{a.title}</p>
              <p className="ask-sub">{a.hint}</p>
              {site.whatsapp && <WhatsAppLink href={site.whatsapp} label={t.contactSection.whatsapp} newTab={t.contactSection.newTab} className="link-u ask-mail hover:text-accent" />}
            </div>
            <button type="button" className="icon-btn" onClick={close} aria-label={a.close}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>

          <div ref={log} className="ask-log" role="log" aria-label={a.log} aria-live="polite">
            {msgs.length === 0 && (
              <div className="ask-suggest">
                <p className="kicker">{a.suggestions}</p>
                <ul>{a.prompts.map((p) => <li key={p}><button type="button" className="ask-prompt" onClick={() => void send(p)}>{p}</button></li>)}</ul>
              </div>
            )}
            {msgs.map((m) => (
              <div key={m.id} className={`ask-msg ask-${m.role}`}>
                <p className="kicker ask-who">{m.role === 'you' ? a.you : a.yara}</p>
                <p className="ask-text" dir="auto">{m.text}</p>
                {m.mail && <a href={m.mail} className="link-u ask-mail">{a.emailIt}</a>}
              </div>
            ))}
            {busy && <p className="ask-busy" role="status">{a.thinking}</p>}
          </div>

          <form className="ask-form" onSubmit={onSubmit}>
            <label htmlFor="ask-input" className="sr-only">{a.placeholder}</label>
            <textarea
              id="ask-input" ref={input} className="ask-input" rows={2} maxLength={500} value={value} placeholder={a.placeholder}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(value) } }}
            />
            <button type="submit" className="btn btn-solid ask-send" disabled={busy || !value.trim()}>{a.send}</button>
          </form>
        </div>
      )}

      <button ref={launch} type="button" className="ask-launch" aria-expanded={open} aria-controls="ask-panel" onClick={() => (open ? close() : setOpen(true))}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" /></svg>
        <span>{a.launch}</span>
      </button>
    </div>
  )
}
