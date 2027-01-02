import type { CSSProperties } from 'react'
import BrandJ from './BrandJ'

type Props = {
  words: [string, string]
  size: string
  script?: 'latin' | 'arabic'
}

// Editorial signature typography: clean masked reveal with custom BrandJ in Latin mode.
export default function Signature({ words, size, script = 'latin' }: Props) {
  const [first, second] = words
  const customJ = script === 'latin' && second.startsWith('J')
  return (
    <span className={`sig sig-${script}`} style={{ fontSize: size } as CSSProperties}>
      <span className="sr-only">{first} {second}</span>
      <span className="contents" aria-hidden="true">
        <span className="sig-mask"><span className="sig-rise sig-yara">{first}</span></span>
        <span className="sig-mask">
          <span className="sig-rise sig-jaber">
            {customJ && <BrandJ className="brand-j" />}
            <span className="sig-rest">{customJ ? second.slice(1) : second}</span>
          </span>
        </span>
      </span>
    </span>
  )
}
