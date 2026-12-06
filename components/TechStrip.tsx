import type { ReactNode } from 'react'

const S = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">{children}</svg>
)
const techs: { name: string; icon: ReactNode }[] = [
  { name: 'React', icon: <S><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></S> },
  { name: 'Next.js', icon: <S><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" /><path d="M9 8v8M9 8l6.5 8.5M15 8v4" stroke="var(--bg)" /></S> },
  { name: 'TypeScript', icon: <S><rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none" /><text x="12" y="16.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--bg)" stroke="none">TS</text></S> },
  { name: 'Tailwind CSS', icon: <S><path d="M3 9c1.3-3 3.3-4.300 6-4 2.500.300 3.200 3 6 3 1.600 0 2.800-.800 4-2.500M3 16c1.300-3 3.300-4.300 6-4 2.500.300 3.200 3 6 3 1.600 0 2.800-.800 4-2.500" /></S> },
  { name: 'Supabase', icon: <S><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6" /></S> },
]

export default function TechStrip() {
  return (
    <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium" dir="ltr">
      {techs.map((x) => (
        <li key={x.name} className="tech flex items-center gap-2">{x.icon}<span>{x.name}</span></li>
      ))}
    </ul>
  )
}
