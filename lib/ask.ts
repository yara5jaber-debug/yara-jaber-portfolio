import type { Lang } from '@/lib/i18n'

export type AskResult =
  | { status: 'answered'; text: string }
  | { status: 'unavailable' }
  | { status: 'limited' }
  | { status: 'error' }

// Connected to the server-side Ask Yara Route Handler (returns 503 until GEMINI_API_KEY is configured).
export const ASK_ENDPOINT = '/api/ask' as string | null

export async function askYara(question: string, lang: Lang): Promise<AskResult> {
  if (!ASK_ENDPOINT) return { status: 'unavailable' }
  const cleaned = question.trim()
  if (!cleaned) return { status: 'error' }

  try {
    const res = await fetch(ASK_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: cleaned, lang }),
    })
    const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string }
    if (res.status === 503) {
      return data.error === 'upstream_unavailable' ? { status: 'error' } : { status: 'unavailable' }
    }
    if (res.status === 429) return { status: 'limited' }
    if (!res.ok) return { status: 'error' }
    const answer = typeof data.answer === 'string' ? data.answer.trim() : ''
    return answer ? { status: 'answered', text: answer } : { status: 'error' }
  } catch {
    return { status: 'error' }
  }
}
