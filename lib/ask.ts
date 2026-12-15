import type { Lang } from '@/lib/i18n'

export type AskResult = { status: 'answered'; text: string } | { status: 'unavailable' } | { status: 'limited' } | { status: 'error' }

// ---- Backend integration point (no backend exists yet; no AI or database credentials are used in this phase) ----
// Set ASK_ENDPOINT to a route (for example '/api/ask') when it exists.
// Request:  POST JSON { question: string (max 500 chars), lang: 'en' | 'ar' }
// Response: 200 { answer: string } | 503 not configured | 429 rate limited | anything else = error.
// The server must answer only from verified, published portfolio data. Until then the interface says it is not connected and never invents an answer.
export const ASK_ENDPOINT = null as string | null

export async function askYara(question: string, lang: Lang): Promise<AskResult> {
  if (!ASK_ENDPOINT) return { status: 'unavailable' }
  try {
    const res = await fetch(ASK_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, lang }) })
    if (res.status === 503) return { status: 'unavailable' }
    if (res.status === 429) return { status: 'limited' }
    if (!res.ok) return { status: 'error' }
    const data = (await res.json()) as { answer?: string }
    return data.answer ? { status: 'answered', text: data.answer } : { status: 'error' }
  } catch {
    return { status: 'error' }
  }
}