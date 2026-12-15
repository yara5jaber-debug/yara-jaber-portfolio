import { createHash } from 'node:crypto'

// In-memory fixed windows. Works on a single server; on serverless each instance has its own counters,
// so treat this as a basic brake, not a guarantee. A shared store can replace `take` later without changing callers.
const store = new Map<string, { n: number; reset: number }>()

function take(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  if (store.size > 5000) for (const [k, v] of store) if (v.reset < now) store.delete(k)
  const cur = store.get(key)
  if (!cur || cur.reset < now) { store.set(key, { n: 1, reset: now + windowMs }); return true }
  cur.n += 1
  return cur.n <= limit
}

// The visitor key is a salted hash; the raw IP is never stored or logged.
function visitorKey(req: Request, salt?: string): string {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
  return createHash('sha256').update(`${salt ?? ''}|${ip}`).digest('hex').slice(0, 32)
}

export function allowContact(req: Request): boolean {
  const k = visitorKey(req, process.env.CONTACT_RATE_SALT)
  return take(`c10:${k}`, 3, 10 * 60_000) && take(`c24:${k}`, 8, 24 * 3_600_000) && take('c-global', 200, 24 * 3_600_000)
}

export function allowAsk(req: Request): boolean {
  const k = visitorKey(req, process.env.ASK_RATE_SALT || process.env.CONTACT_RATE_SALT)
  return take(`a10:${k}`, 6, 10 * 60_000) && take(`a24:${k}`, 25, 24 * 3_600_000) && take('a-global', 300, 24 * 3_600_000)
}
