'use client'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import WhatsAppLink, { WhatsAppIcon } from './WhatsAppLink'
import { digits } from '@/lib/projects'
import {
  CONTACT_LIMITS, CONTACT_TOPICS, prepareMailto, prepareWhatsApp, submitContact, validateContact,
  type ContactError, type ContactErrors, type ContactField,
} from '@/lib/contact'
import { site } from '@/lib/site'
import '@/app/projects.css'
import '@/app/contact.css'

type Status = 'idle' | 'sending' | 'sent' | 'fallback' | 'failed' | 'rejected' | 'limited' | 'tooFast'

export default function Contact({ n }: { n: number }) {
  const { t, lang } = usePrefs()
  const c = t.contactSection
  const [topic, setTopic] = useState(CONTACT_TOPICS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const started = useRef(0)
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => {
    started.current = Date.now()
    return () => clearTimeout(copyTimer.current)
  }, [])

  const errText = (e: ContactError) => (e === 'required' ? c.errRequired : e === 'invalid' ? c.errEmail : c.errTooLong)
  const clear = (f: ContactField) => { if (errors[f]) setErrors((x) => ({ ...x, [f]: undefined })) }

  const validateForm = () => {
    const input = { topic, name, email, message }
    const errs = validateContact(input)
    setErrors(errs)
    const first = (['name', 'email', 'message'] as const).find((k) => errs[k])
    if (first) {
      setStatus('idle')
      document.getElementById(`ct-${first}`)?.focus()
      return null
    }
    return input
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const input = validateForm()
    if (!input) return

    setStatus('sending')
    const botcheck = new FormData(e.currentTarget).has('botcheck')
    const out = await submitContact(input, lang, { botcheck, elapsed: Date.now() - started.current })
    if (out.status === 'sent') { setStatus('sent'); setName(''); setEmail(''); setMessage(''); return }
    if (out.status === 'unavailable') { setStatus('fallback'); window.location.href = prepareMailto(input, c.subjects, site.email); return }
    if (out.status === 'rejected' && out.errors) setErrors(out.errors)
    setStatus(out.status)
  }

  const openWhatsApp = () => {
    const input = validateForm()
    if (input) window.open(prepareWhatsApp(input, c, site.whatsapp), '_blank', 'noopener,noreferrer')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const notice: Record<Status, string> = { idle: '', sending: c.sending, sent: c.sent, fallback: c.fallback, failed: c.failed, rejected: c.rejected, limited: c.limited, tooFast: c.tooFast }
  const showMail = status === 'fallback' || status === 'failed' || status === 'limited'

  const field = (id: ContactField, label: string, node: (p: Record<string, unknown>) => ReactNode, optional = false) => {
    const err = errors[id]
    return (
      <div className="ct-field">
        <label htmlFor={`ct-${id}`} className="kicker ct-label">{label}{optional && <> <span className="ct-opt">({c.optional})</span></>}</label>
        {node({ id: `ct-${id}`, 'aria-invalid': err ? true : undefined, 'aria-describedby': err ? `ct-${id}-e` : undefined })}
        {err && <p id={`ct-${id}-e`} className="ct-err" role="alert">{errText(err)}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className={`contact${lang === 'ar' ? ' contact-ar' : ''}`} aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{digits(String(n).padStart(2, '0'), lang)}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{c.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <h1 id="contact-title" className="ct-title mt-10 lg:mt-14">
          <span className="pj-line"><Reveal as="span" variant="rise">{c.title[0]}</Reveal></span>
          <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{c.title[1]}</Reveal></span>
        </h1>

        <div className="ct-grid">
          <div className="ct-side">
            <Reveal><p className="ct-statement">{c.statement}</p></Reveal>
            <Reveal delay={0.1}>
              <p className="kicker ct-label">{c.emailLabel}</p>
              <a href={`mailto:${site.email}`} className="ct-mail" dir="ltr">{site.email}</a>
              <button type="button" className="ct-copy" onClick={copy}>{copied ? c.copied : c.copy}</button>
              <span className="sr-only" role="status">{copied ? c.copied : ''}</span>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="kicker ct-label">{c.channels}</p>
              <ul className="ct-links">
                <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ct-link"><span dir="ltr">LinkedIn</span><span aria-hidden="true">↗</span><span className="sr-only"> {c.newTab}</span></a></li>
                <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="ct-link"><span dir="ltr">GitHub</span><span aria-hidden="true">↗</span><span className="sr-only"> {c.newTab}</span></a></li>
                {site.whatsapp && <li><WhatsAppLink href={site.whatsapp} label={c.whatsapp} newTab={c.newTab} className="ct-link" /></li>}
                <li>
                  <a href={site.cv} download="Yara-Hamed-Jaber-CV.pdf" className="ct-link">
                    <span>{t.cv}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="ct-formwrap">
            <form className="ct-form" onSubmit={onSubmit} noValidate>
              <fieldset className="ct-topics">
                <legend className="kicker ct-label">{c.topicLabel}</legend>
                {CONTACT_TOPICS.map((id) => (
                  <label key={id} className="ct-chip">
                    <input type="radio" name="topic" value={id} checked={topic === id} onChange={() => setTopic(id)} className="sr-only" />
                    <span>{c.topics[id]}</span>
                  </label>
                ))}
              </fieldset>

              {field('name', c.name, (p) => (
                <input {...p} className="ct-input" type="text" autoComplete="name" value={name} maxLength={CONTACT_LIMITS.name + 20} onChange={(e) => { setName(e.target.value); clear('name') }} />
              ), true)}
              {field('email', c.emailField, (p) => (
                <input {...p} className="ct-input" type="text" inputMode="email" dir="ltr" autoComplete="email" placeholder={c.emailPh} value={email} onChange={(e) => { setEmail(e.target.value); clear('email') }} />
              ), true)}
              {field('message', c.message, (p) => (
                <textarea {...p} className="ct-input" rows={5} placeholder={c.messagePh} value={message} maxLength={CONTACT_LIMITS.message + 200} onChange={(e) => { setMessage(e.target.value); clear('message') }} />
              ))}

              <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />

              <div className="ct-actions">
                <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.send}</button>
                <button type="button" className="btn btn-ghost" onClick={openWhatsApp} disabled={status === 'sending'}>
                  <WhatsAppIcon />
                  {c.sendWhatsApp}<span className="sr-only"> {c.newTab}</span>
                </button>
                <p className="ct-hint">{c.hint}</p>
              </div>
              <p className={`ct-status${status === 'sent' ? ' is-ok' : ''}`} role="status">
                {notice[status]} {showMail && <a href={`mailto:${site.email}`} className="link-u" dir="ltr">{site.email}</a>}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
