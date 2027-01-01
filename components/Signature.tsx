import type { CSSProperties } from 'react'
import BrandJ from './BrandJ'

type Props = {
  words: [string, string]
  variant: 'intro' | 'hero'
  size: string
  script?: 'latin' | 'arabic' // each script has its own layout (see .sig-latin / .sig-arabic in globals.css)
}

// The signature: two masked word reveals, the custom J, an orbit line and a sparkle.
// The visual parts are hidden from screen readers; the real text is provided once in .sr-only (good for SEO too).
export default function Signature({ words, variant, size, script = 'latin' }: Props) {
  const [first, second] = words
  const customJ = script === 'latin' && second.startsWith('J')
  return (
    <span className={`sig sig-${variant} sig-${script}`} style={{ fontSize: size } as CSSProperties}>
      <span className="sr-only">{first} {second}</span>
      <span className="contents" aria-hidden="true">
        <span className="sig-mask"><span className="sig-rise sig-yara">{first}</span></span>
        <span className="sig-mask">
          <span className="sig-rise sig-jaber">
            {customJ && <BrandJ className="brand-j" />}
            <span className="sig-rest">{customJ ? second.slice(1) : second}</span>
          </span>
        </span>
        {variant === 'intro' && (
          <svg className="sig-orbit" viewBox="0 0 100 100" preserveAspectRatio="none">
            <ellipse className="draw" cx="50" cy="50" rx="49" ry="46" />
          </svg>
        )}
        <svg className="sig-star" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" />
        </svg>
      </span>
    </span>
  )
}