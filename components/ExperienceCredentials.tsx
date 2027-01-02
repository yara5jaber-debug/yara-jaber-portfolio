'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import type { CertificateCredential, CredentialDocument, PublishedCredential, TrainingCredential } from '@/lib/credentials'
import { digits } from '@/lib/projects'
import '@/app/projects.css'
import '@/app/gallery.css'
import '@/app/credentials.css'

type ActiveDoc = {
  title: string
  doc: CredentialDocument
  opener: HTMLButtonElement
}

function StarMark() {
  return (
    <svg className="cred-star" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" />
    </svg>
  )
}

function DocumentActions({
  title,
  doc,
  onPreview,
}: {
  title: string
  doc: CredentialDocument
  onPreview: (active: ActiveDoc) => void
}) {
  const { t, lang } = usePrefs()
  const c = t.credentialsSection
  if (!doc.available) return null

  return (
    <div className="cred-doc">
      <p className="kicker cred-doc-label">{doc.label[lang]}</p>
      {doc.note && <p className="cred-doc-note">{doc.note[lang]}</p>}
      <div className="cred-actions">
        <button
          type="button"
          className="btn btn-solid"
          onClick={(e) => onPreview({ title, doc, opener: e.currentTarget })}
        >
          {c.previewPdf}
        </button>
        <a
          href={doc.path}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          {c.openPdf} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span>
        </a>
        <a href={doc.path} download className="link-u text-sm font-medium">
          {c.downloadPdf}
        </a>
      </div>
    </div>
  )
}

function TrainingCard({
  item,
  index,
  onPreview,
}: {
  item: TrainingCredential
  index: number
  onPreview: (active: ActiveDoc) => void
}) {
  const { t, lang } = usePrefs()
  const c = t.credentialsSection
  const num = digits(String(index + 1).padStart(2, '0'), lang)

  return (
    <Reveal className="h-full">
      <article className="cred-card h-full" aria-labelledby={`cred-${item.id}-title`}>
        <div>
          <div className="cred-head">
            <span className="cred-station">
              <StarMark />
              <span className="cred-index">{num}</span>
            </span>
            <span className="cred-badge">{item.badge[lang]}</span>
          </div>

          <div className="cred-body">
            <p className="cred-org" dir="ltr">{item.organization}</p>
            <h3 id={`cred-${item.id}-title`} className="cred-title">{item.role[lang]}</h3>
            <p className="cred-period">{item.period[lang]}</p>

            <div className="cred-subline">
              <span className="cred-pill">{c.trainingNote}</span>
            </div>

            <p className="kicker cred-list-label">{c.responsibilitiesLabel}</p>
            <ul className="cred-points">
              {item.responsibilities[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        <DocumentActions
          title={`${item.organization} — ${item.role[lang]}`}
          doc={item.document}
          onPreview={onPreview}
        />
      </article>
    </Reveal>
  )
}

function CertificateCard({
  item,
  index,
  onPreview,
}: {
  item: CertificateCredential
  index: number
  onPreview: (active: ActiveDoc) => void
}) {
  const { t, lang } = usePrefs()
  const c = t.credentialsSection
  const num = digits(String(index + 1).padStart(2, '0'), lang)

  return (
    <Reveal delay={0.1} className="h-full">
      <article className="cred-card h-full" aria-labelledby={`cred-${item.id}-title`}>
        <div>
          <div className="cred-head">
            <span className="cred-station">
              <StarMark />
              <span className="cred-index">{num}</span>
            </span>
            <span className="cred-badge">{item.badge[lang]}</span>
          </div>

          <div className="cred-body">
            <p className="cred-org" dir="auto">{item.issuer[lang]}</p>
            <h3 id={`cred-${item.id}-title`} className="cred-title" dir="auto">{item.title[lang]}</h3>
            <p className="cred-period">{item.period[lang]}</p>

            <dl className="cred-cert-meta">
              <div className="cred-cert-row">
                <dt className="kicker">{c.issuerLabel}</dt>
                <dd dir="auto">{item.issuer[lang]}</dd>
              </div>
              <div className="cred-cert-row">
                <dt className="kicker">{c.durationLabel}</dt>
                <dd>{item.hours[lang]}</dd>
              </div>
              <div className="cred-cert-row">
                <dt className="kicker">{c.datesLabel}</dt>
                <dd>{item.period[lang]}</dd>
              </div>
              {item.certificateId && (
                <div className="cred-cert-row">
                  <dt className="kicker">{c.certificateIdLabel}</dt>
                  <dd dir="ltr">{item.certificateId}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <DocumentActions
          title={`${item.issuer[lang]} — ${item.title[lang]}`}
          doc={item.document}
          onPreview={onPreview}
        />
      </article>
    </Reveal>
  )
}

export default function ExperienceCredentials({ items }: { items: PublishedCredential[] }) {
  const { t, lang } = usePrefs()
  const c = t.credentialsSection
  const [preview, setPreview] = useState<ActiveDoc | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!preview || !dialog) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    closeBtnRef.current?.focus()
    return () => {
      dialog.close()
      document.body.style.overflow = prevOverflow
    }
  }, [preview])

  const closePreview = () => {
    dialogRef.current?.close()
    preview?.opener.focus()
    setPreview(null)
  }

  return (
    <section
      id="experience"
      className={`credentials${lang === 'ar' ? ' credentials-ar' : ''}`}
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeader as="h1"
          num={digits(c.num, lang)}
          label={c.label}
          titleId="experience-title"
          title={c.title}
          statement={c.statement}
        />

        <div className="cred-grid">
          {items.map((item, idx) =>
            item.kind === 'training' ? (
              <TrainingCard key={item.id} item={item} index={idx} onPreview={setPreview} />
            ) : (
              <CertificateCard key={item.id} item={item} index={idx} onPreview={setPreview} />
            ),
          )}
        </div>

        <Reveal>
          <Link href="/services" className="gal-next">
            <span className="kicker">{c.next}</span>
            <span className="gal-next-name">{t.nav.services}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </Link>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        className="cred-modal-backdrop"
        aria-labelledby="cred-modal-title"
        onCancel={(e) => {
          e.preventDefault()
          closePreview()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closePreview()
        }}
      >
        {preview && (
          <div className="cred-modal">
            <div className="cred-modal-bar">
              <div>
                <p id="cred-modal-title" className="cred-modal-title">{preview.title}</p>
                <p className="kicker text-muted">{preview.doc.label[lang]}</p>
              </div>
              <div className="cred-modal-tools">
                <a
                  href={preview.doc.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u text-sm font-medium"
                >
                  {c.openPdf} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span>
                </a>
                <a href={preview.doc.path} download className="link-u text-sm font-medium">
                  {c.downloadPdf}
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="icon-btn px-4 text-sm font-medium"
                  onClick={closePreview}
                >
                  {c.closePreview}
                </button>
              </div>
            </div>
            <iframe
              src={preview.doc.path}
              title={preview.title}
              className="cred-modal-frame"
            />
          </div>
        )}
      </dialog>
    </section>
  )
}
