'use client'

import { useState, type CSSProperties } from 'react'
import { usePrefs } from '@/components/PrefsProvider'

type Direction = 'ltr' | 'rtl'
type CssMode = 'logical' | 'physical'

export default function RtlInspector() {
  const { t, lang } = usePrefs()
  const copy = t.labSection.rtl
  const [dir, setDir] = useState<Direction>(lang === 'ar' ? 'rtl' : 'ltr')
  const [cssMode, setCssMode] = useState<CssMode>('logical')

  const isLogical = cssMode === 'logical'
  const isRtl = dir === 'rtl'

  const previewStyle: CSSProperties = isLogical
    ? {
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        borderInlineStart: '3px solid var(--accent)',
        borderInlineEnd: '1px solid var(--line)',
        paddingInlineStart: '1.15rem',
        paddingInlineEnd: '0.85rem',
        textAlign: 'start',
      }
    : {
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        borderLeft: '3px solid var(--accent)',
        borderRight: '1px solid var(--line)',
        paddingLeft: '1.15rem',
        paddingRight: '0.85rem',
        textAlign: 'left',
      }

  const badgeStyle: CSSProperties = isLogical
    ? { marginInlineStart: 'auto' }
    : { marginLeft: 'auto' }

  const activeSnippet = isLogical
    ? [
        `dir="${dir}"`,
        'border-inline-start: 3px solid var(--accent);',
        'padding-inline-start: 1.15rem;',
        'text-align: start;',
      ]
    : [
        `dir="${dir}"`,
        'border-left: 3px solid var(--accent);',
        'padding-left: 1.15rem;',
        'text-align: left;',
      ]

  return (
    <div className="lab-bench" aria-label={copy.label}>
      <div className="lab-bench-head">
        <p className="kicker lab-bench-kicker">{copy.label}</p>
        <span className={`lab-badge${isLogical ? ' is-pass' : ' is-warn'}`}>
          {isLogical ? copy.logical : copy.physical}
        </span>
      </div>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <span className="kicker lab-control-label">{copy.dirLabel}</span>
          <div className="lab-pills" role="group" aria-label={copy.dirLabel}>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={dir === 'ltr'}
              onClick={() => setDir('ltr')}
            >
              {copy.ltr}
            </button>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={dir === 'rtl'}
              onClick={() => setDir('rtl')}
            >
              {copy.rtl}
            </button>
          </div>
        </div>

        <div className="lab-control-group">
          <span className="kicker lab-control-label">{copy.cssModeLabel}</span>
          <div className="lab-pills" role="group" aria-label={copy.cssModeLabel}>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={cssMode === 'logical'}
              onClick={() => setCssMode('logical')}
            >
              {copy.logical}
            </button>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={cssMode === 'physical'}
              onClick={() => setCssMode('physical')}
            >
              {copy.physical}
            </button>
          </div>
        </div>
      </div>

      <p className={`lab-status-line${!isLogical && isRtl ? ' is-warn' : ''}`} aria-live="polite">
        {isLogical ? copy.logicalOk : copy.physicalWarn}
      </p>

      <div className="lab-rtl-card" dir={dir} style={previewStyle}>
        <div className="lab-rtl-card-top">
          <span className="kicker lab-rtl-tag">{copy.previewTag}</span>
          <span className="lab-rtl-pill" style={badgeStyle} dir="ltr">
            {dir.toUpperCase()} · {cssMode}
          </span>
        </div>
        <h4 className="lab-rtl-title">
          {isRtl ? copy.sampleTitleRtl : copy.sampleTitleLtr}
        </h4>
        <p className="lab-rtl-body">
          {isRtl ? copy.sampleBodyRtl : copy.sampleBodyLtr}
        </p>
        <div className="lab-rtl-action">
          <span>{isRtl ? copy.sampleActionRtl : copy.sampleActionLtr}</span>
          <span aria-hidden="true">{isLogical && isRtl ? '←' : '→'}</span>
        </div>
      </div>

      <div className="lab-code-box">
        <p className="kicker lab-control-label">{copy.cssRulesLabel}</p>
        <pre className="lab-code" dir="ltr">
          <code>{activeSnippet.join('\n')}</code>
        </pre>
      </div>
    </div>
  )
}
