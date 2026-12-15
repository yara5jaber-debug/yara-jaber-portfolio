'use client'
import Image from 'next/image'
import { usePrefs } from './PrefsProvider'
import { coverVariantFor, type ArticleSummary, type CoverVariant } from '@/lib/journal'
import type { ReactElement } from 'react'

type Props = {
  article: Pick<ArticleSummary, 'slug' | 'cover' | 'coverVariant'>
  n?: string // large issue number (cards only)
  decorative?: boolean // true when the cover sits inside a link that already has a title
  sizes?: string
}

const STAR = 'M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z'
const Star = ({ x, y, s = 0.9 }: { x: number; y: number; s?: number }) => (
  <path className="st" d={STAR} transform={`translate(${x} ${y}) scale(${s})`} />
)

// Brand compositions drawn with the theme tokens, so they follow light/dark automatically.
function Art({ variant }: { variant: CoverVariant }) {
  const common = { className: 'jr-cover-art', viewBox: '0 0 400 250', preserveAspectRatio: 'xMidYMid slice' as const, 'aria-hidden': true as const }
  const stroke = { vectorEffect: 'non-scaling-stroke' as const }
  if (variant === 'constellation') {
    const pts: [number, number][] = [[60, 190], [130, 120], [210, 150], [280, 70], [350, 120]]
    return (
      <svg {...common}>
        <polyline points={pts.map((p) => p.join(',')).join(' ')} {...stroke} />
        {pts.map(([x, y], i) => (i === 3 ? <Star key={i} x={x - 11} y={y - 11} s={0.9} /> : <circle key={i} className="st" cx={x} cy={y} r={3.5} />))}
        <circle cx="130" cy="120" r="14" {...stroke} opacity=".5" />
      </svg>
    )
  }
  if (variant === 'arc') {
    return (
      <svg {...common}>
        {[70, 120, 175, 235].map((r) => <circle key={r} cx="400" cy="250" r={r} {...stroke} opacity={r > 200 ? 0.45 : 0.85} />)}
        <Star x={288} y={86} s={0.85} />
      </svg>
    )
  }
  if (variant === 'grid') {
    const dots: ReactElement[] = []
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) dots.push(<circle key={`${r}-${c}`} className="st" cx={70 + c * 36} cy={50 + r * 36} r={1.6} opacity=".55" />)
    return (
      <svg {...common}>
        {dots}
        <circle cx="250" cy="122" r="26" {...stroke} />
        <Star x={238} y={110} s={1} />
      </svg>
    )
  }
  if (variant === 'bloom') {
    const rays = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2
      const r1 = 28, r2 = i % 2 ? 78 : 118
      return <line key={i} x1={(290 + Math.cos(a) * r1).toFixed(1)} y1={(110 + Math.sin(a) * r1).toFixed(1)} x2={(290 + Math.cos(a) * r2).toFixed(1)} y2={(110 + Math.sin(a) * r2).toFixed(1)} {...stroke} />
    })
    return <svg {...common}>{rays}<Star x={278} y={98} s={1} /></svg>
  }
  return (
    <svg {...common}>
      <ellipse cx="270" cy="100" rx="190" ry="70" transform="rotate(-18 270 100)" {...stroke} />
      <ellipse cx="270" cy="100" rx="125" ry="44" transform="rotate(-18 270 100)" {...stroke} opacity=".5" />
      <Star x={320} y={54} s={0.9} />
    </svg>
  )
}

export default function JournalCover({ article, n, decorative = false, sizes = '(min-width: 1024px) 60vw, 100vw' }: Props) {
  const { lang } = usePrefs()
  const img = article.cover && article.cover.src.startsWith('/') ? article.cover : null
  return (
    <div className={`jr-cover${img ? ' has-img' : ''}`} data-variant={coverVariantFor(article)}>
      {img ? (
        <Image src={img.src} alt={decorative ? '' : img.alt[lang]} fill sizes={sizes} className="jr-cover-img" style={{ objectPosition: img.focus ?? '50% 50%' }} />
      ) : (
        <Art variant={coverVariantFor(article)} />
      )}
      <svg className="jr-cover-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={STAR} /></svg>
      {n && <span className="jr-cover-num" aria-hidden="true">{n}</span>}
    </div>
  )
}