'use client'
import Image from 'next/image'
import { usePrefs } from './PrefsProvider'
import type { Media } from '@/lib/projects'

type Props = { media: Media; sizes: string; priority?: boolean; className?: string }

// Clean editorial frame for one project screenshot (no fake browser dots or URL bar).
export default function MediaFrame({ media, sizes, priority = false, className = '' }: Props) {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  const known = media.width && media.height ? `${media.width} / ${media.height}` : undefined
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-screen" style={{ aspectRatio: known ?? (media.ready ? undefined : '16 / 10') }}>
        {media.ready ? (
          known ? (
            <Image src={media.file} alt={media.alt[lang]} fill sizes={sizes} priority={priority} className="frame-img" />
          ) : (
            <Image src={media.file} alt={media.alt[lang]} width={1600} height={1000} sizes={sizes} priority={priority} className="frame-img-auto" style={{ width: '100%', height: 'auto' }} />
          )
        ) : (
          <div className="frame-empty" role="img" aria-label={`${s.needShot}: ${media.caption[lang]}`}>
            <p className="kicker">{s.needShot}</p>
            <p className="frame-empty-title">{media.caption[lang]}</p>
            <p className="frame-empty-hint">{s.addFile}</p>
            <code dir="ltr">public{media.file}</code>
            <p className="frame-empty-hint" dir="ltr">1600 × 1000 px</p>
          </div>
        )}
      </div>
    </figure>
  )
}
