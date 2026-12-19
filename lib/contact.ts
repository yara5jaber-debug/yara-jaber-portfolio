import type { Lang } from '@/lib/i18n'

export type ContactTopic = 'project' | 'role' | 'hello'
export type ContactInput = { topic: ContactTopic; name: string; email: string; message: string }
export type ContactField = 'name' | 'email' | 'message'
export type ContactError = 'required' | 'invalid' | 'tooLong'
export type ContactErrors = Partial<Record<ContactField, ContactError>>

export const CONTACT_TOPICS: ContactTopic[] = ['project', 'role', 'hello']
const TOPIC_LABELS: Record<ContactTopic, string> = { project: 'Project inquiry', role: 'Opportunity', hello: 'Hello' }
export const CONTACT_LIMITS = { name: 80, email: 254, message: 2000, minMessage: 3 } as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Strip control characters from the contact details before validation or delivery.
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

// Used when Web3Forms is unconfigured or unavailable.
export function prepareMailto(raw: ContactInput, subjects: Record<ContactTopic, string>, to: string): string {
  const i = normalizeContact(raw)
  const subject = i.name ? `${subjects[i.topic]} — ${i.name}` : subjects[i.topic]
  const sign = [i.name ? `— ${i.name}` : '', i.email].filter(Boolean).join('\n')
  const body = sign ? `${i.message}\n\n${sign}` : i.message
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function prepareWhatsApp(
  raw: ContactInput,
  copy: { subjects: Record<ContactTopic, string>; name: string; emailField: string },
  href: string,
): string {
  const input = normalizeContact(raw)
  const details = [copy.subjects[input.topic]]
  if (input.name) details.push(`${copy.name}: ${input.name}`)
  if (input.email) details.push(`${copy.emailField}: ${input.email}`)

  const url = new URL(href)
  url.searchParams.set('text', `${details.join('\n')}\n\n${input.message}`)
  return url.toString()
}

export type ContactOutcome = { status: 'sent' | 'unavailable' | 'limited' | 'tooFast' | 'rejected' | 'failed'; errors?: ContactErrors }

export async function submitContact(raw: ContactInput, lang: Lang, meta: { botcheck: boolean; elapsed: number }): Promise<ContactOutcome> {
  if (meta.botcheck) return { status: 'rejected' }
  if (meta.elapsed < 2500) return { status: 'tooFast' }

  const input = normalizeContact(raw)
  const errors = validateContact(input)
  if (Object.keys(errors).length) return { status: 'rejected', errors }
  if ((input.message.match(/https?:\/\/|www\./gi) ?? []).length > 2) return { status: 'rejected' }

  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
  if (!key) return { status: 'unavailable' }
  const topic = TOPIC_LABELS[input.topic]
  const subject = `[Portfolio] ${topic}${input.name ? ` — ${input.name.slice(0, 60)}` : ''}`

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject,
        topic,
        language: lang === 'ar' ? 'Arabic' : 'English',
        message: input.message,
        ...(input.name ? { name: input.name } : {}),
        ...(input.email ? { email: input.email } : {}),
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    })
    if (res.status === 503) return { status: 'unavailable' }
    if (res.status === 429) return { status: 'limited' }
    if (res.status === 400) return { status: 'rejected' }
    if (!res.ok) return { status: 'failed' }
    const data = (await res.json()) as { success?: unknown } | null
    return { status: data?.success === true ? 'sent' : 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
