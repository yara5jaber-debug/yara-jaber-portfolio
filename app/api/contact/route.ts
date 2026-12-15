import { TOPIC_LABELS, isTopic, normalizeContact, validateContact, type ContactInput } from '@/lib/contact'
import { allowContact } from '@/lib/rate-limit'
import { site } from '@/lib/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 8000

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const str = (v: unknown) => (typeof v === 'string' ? v : '')

export async function POST(req: Request) {
  // 1. Same-origin only
  const origin = req.headers.get('origin')
  if (origin) {
    const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
    try { if (new URL(origin).host !== host) return json({ error: 'forbidden' }, 403) } catch { return json({ error: 'forbidden' }, 403) }
  }
  if (!req.headers.get('content-type')?.includes('application/json')) return json({ error: 'bad_request' }, 415)

  // 2. Parse with a byte cap and object shape check
  const raw = await req.text()
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) return json({ error: 'too_large' }, 413)
  let parsed: unknown
  try { parsed = JSON.parse(raw) } catch { return json({ error: 'bad_request' }, 400) }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return json({ error: 'bad_request' }, 400)
  const b = parsed as Record<string, unknown>

  // 3. Spam checks: hidden honeypot field and a minimum fill-in time
  if (str(b.website).trim()) return json({ error: 'rejected' }, 400)
  if (typeof b.elapsed !== 'number' || !Number.isFinite(b.elapsed) || b.elapsed < 2500) return json({ error: 'too_fast' }, 422)

  // 4. Server-side validation (same rules as the form)
  if (!isTopic(b.topic)) return json({ error: 'invalid' }, 400)
  const input: ContactInput = normalizeContact({ topic: b.topic, name: str(b.name), email: str(b.email), message: str(b.message) })
  const fields = validateContact(input)
  if (Object.keys(fields).length) return json({ error: 'invalid', fields }, 400)
  if ((input.message.match(/https?:\/\/|www\./gi) ?? []).length > 2) return json({ error: 'rejected' }, 400)

  // 5. Honest fallback: without credentials nothing is sent and the form says so
  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()
  if (!key || !from) return json({ error: 'not_configured' }, 503)
  const to = process.env.CONTACT_TO_EMAIL?.trim() || site.email

  // 6. Rate limit
  if (!allowContact(req)) return json({ error: 'rate_limited' }, 429)

  // 7. Send through Resend. Plain text only (no HTML), subject built from fixed labels.
  const lang = b.lang === 'ar' ? 'Arabic' : 'English'
  const text = [
    `Topic: ${TOPIC_LABELS[input.topic]}`,
    `Name: ${input.name || '(not given)'}`,
    `Reply email: ${input.email || '(not given)'}`,
    `Language: ${lang}`,
    '',
    input.message,
  ].join('\n')
  const subject = `[Portfolio] ${TOPIC_LABELS[input.topic]}${input.name ? ` — ${input.name.slice(0, 60)}` : ''}`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ from, to: [to], subject, text, ...(input.email ? { reply_to: input.email } : {}) }),
      signal: AbortSignal.timeout(10_000),
    })
    const data = (await res.json().catch(() => ({}))) as { id?: string }
    if (res.ok && typeof data.id === 'string') return json({ ok: true }) // confirmed by the provider
    console.error('[contact] Resend rejected the request, status', res.status) // never log message content
    return json({ error: 'send_failed' }, 502)
  } catch {
    console.error('[contact] Resend request failed')
    return json({ error: 'send_failed' }, 502)
  }
}
