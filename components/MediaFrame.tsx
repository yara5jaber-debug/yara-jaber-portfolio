'use client'
import Image from 'next/image'
import { usePrefs } from './PrefsProvider'
import type { Media } from '@/lib/projects'

type Props = { media: Media; domain: string; sizes: string; priority?: boolean; className?: string }

// A browser-style frame for one project screenshot.
// - ready: true  -> the real image, shown with its own proportions (nothing is cropped unless a layout asks for it in CSS).
// - ready: false -> a clearly labelled empty frame naming the file to add (never a fake screenshot).
export default function MediaFrame({ media, domain, sizes, priority = false, className = '' }: Props) {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  const known = media.width && media.height ? `${media.width} / ${media.height}` : undefined
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-bar" aria-hidden="true">
        <i /><i /><i />
        {domain && <span dir="ltr">{domain}</span>}
      </div>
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