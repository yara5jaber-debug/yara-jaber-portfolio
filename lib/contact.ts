import type { Lang } from '@/lib/i18n'

export type ContactTopic = 'project' | 'role' | 'hello'
export type ContactInput = { topic: ContactTopic; name: string; email: string; message: string }
export type ContactField = 'name' | 'email' | 'message'
export type ContactError = 'required' | 'invalid' | 'tooLong'
export type ContactErrors = Partial<Record<ContactField, ContactError>>

export const CONTACT_TOPICS: ContactTopic[] = ['project', 'role', 'hello']
export const TOPIC_LABELS: Record<ContactTopic, string> = { project: 'Project inquiry', role: 'Opportunity', hello: 'Hello' } // used in the email subject
export const CONTACT_LIMITS = { name: 80, email: 254, message: 2000, minMessage: 3 } as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isTopic = (v: unknown): v is ContactTopic => typeof v === 'string' && (CONTACT_TOPICS as string[]).includes(v)

// Shared by the form and the API route. Removes control characters (no header or line injection through name/email).
export function normalizeContact(i: ContactInput): ContactInput {
  const line = (s: string) => s.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
  return {
    topic: i.topic,
    name: line(i.name),
    email: line(i.email),
    message: i.message.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(),
  }
}

export function validateContact(raw: ContactInput): ContactErrors {
  const i = normalizeContact(raw)
  const e: ContactErrors = {}
  if (i.name.length > CONTACT_LIMITS.name) e.name = 'tooLong'
  if (i.email) {
    if (i.email.length > CONTACT_LIMITS.email) e.email = 'tooLong'
    else if (!EMAIL.test(i.email)) e.email = 'invalid'
  }
  if (i.message.length < CONTACT_LIMITS.minMessage) e.message = 'required'
  else if (i.message.length > CONTACT_LIMITS.message) e.message = 'tooLong'
  return e
}

// Used only when the server reports that email sending is not configured.
export function prepareMailto(raw: ContactInput, subjects: Record<ContactTopic, string>, to: string): string {
  const i = normalizeContact(raw)
  const subject = i.name ? `${subjects[i.topic]} — ${i.name}` : subjects[i.topic]
  const sign = [i.name ? `— ${i.name}` : '', i.email].filter(Boolean).join('\n')
  const body = sign ? `${i.message}\n\n${sign}` : i.message
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export type ContactOutcome = { status: 'sent' | 'unavailable' | 'limited' | 'tooFast' | 'rejected' | 'failed'; errors?: ContactErrors }

// "sent" is returned only when the API answered { ok: true }, which the server sends only after Resend confirmed the email.
export async function submitContact(raw: ContactInput, lang: Lang, meta: { website: string; elapsed: number }): Promise<ContactOutcome> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...normalizeContact(raw), lang, website: meta.website, elapsed: meta.elapsed }),
    })
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: ContactErrors }
    if (res.ok && data.ok === true) return { status: 'sent' }
    if (res.status === 503) return { status: 'unavailable' }
    if (res.status === 429) return { status: 'limited' }
    if (res.status === 422) return { status: 'tooFast' }
    if (res.status === 400) return { status: 'rejected', errors: data.fields }
    return { status: 'failed' }
  } catch {
    return { status: 'failed' }
  }
}