'use client'

import { useState } from 'react'
import { usePrefs } from '@/components/PrefsProvider'
import { brandPresets, evaluateClamp, evaluateContrast, normalizeHex } from '@/lib/lab-simulators'

export default function BrandContrastLab() {
  const { t } = usePrefs()
  const copy = t.labSection.contrast

  const [fgInput, setFgInput] = useState('#2D1C18')
  const [bgInput, setBgInput] = useState('#F3E6D5')
  const [fgColor, setFgColor] = useState('#2D1C18')
  const [bgColor, setBgColor] = useState('#F3E6D5')
  const [activeSlot, setActiveSlot] = useState<'fg' | 'bg'>('fg')

  const [viewportPx, setViewportPx] = useState(1024)
  const [minRem, setMinRem] = useState(1.15)
  const [maxRem, setMaxRem] = useState(2.25)

  const handleHexChange = (target: 'fg' | 'bg', raw: string) => {
    if (target === 'fg') {
      setFgInput(raw)
      const norm = normalizeHex(raw)
      if (norm) setFgColor(norm)
    } else {
      setBgInput(raw)
      const norm = normalizeHex(raw)
      if (norm) setBgColor(norm)
    }
  }

  const applyPreset = (hex: string) => {
    if (activeSlot === 'fg') {
      setFgColor(hex)
      setFgInput(hex)
    } else {
      setBgColor(hex)
      setBgInput(hex)
    }
  }

  const swapColors = () => {
    setFgColor(bgColor)
    setBgColor(fgColor)
    setFgInput(bgColor)
    setBgInput(fgColor)
  }

  const contrast = evaluateContrast(fgColor, bgColor)
  const fgInvalid = normalizeHex(fgInput) === null
  const bgInvalid = normalizeHex(bgInput) === null
  const clampEval = evaluateClamp(minRem, 3.0, maxRem, viewportPx)

  return (
    <div className="lab-bench" aria-label={copy.label}>
      <div className="lab-bench-head">
        <p className="kicker lab-bench-kicker">{copy.label}</p>
        <button type="button" className="lab-pill" onClick={swapColors}>
          {copy.swap}
        </button>
      </div>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <label htmlFor="lab-fg-hex" className="kicker lab-control-label">
            {copy.fgLabel}
          </label>
          <div className="lab-color-row">
            <input
              type="color"
              aria-label={copy.fgLabel}
              className="lab-color-picker"
              value={fgColor}
              onChange={(e) => {
                setActiveSlot('fg')
                handleHexChange('fg', e.target.value)
              }}
            />
            <input
              id="lab-fg-hex"
              type="text"
              dir="ltr"
              className="lab-hex-input"
              value={fgInput}
              onFocus={() => setActiveSlot('fg')}
              onChange={(e) => handleHexChange('fg', e.target.value)}
              maxLength={7}
            />
          </div>
          {fgInvalid && <span className="lab-field-err">{copy.invalidHex}</span>}
        </div>

        <div className="lab-control-group">
          <label htmlFor="lab-bg-hex" className="kicker lab-control-label">
            {copy.bgLabel}
          </label>
          <div className="lab-color-row">
            <input
              type="color"
              aria-label={copy.bgLabel}
              className="lab-color-picker"
              value={bgColor}
              onChange={(e) => {
                setActiveSlot('bg')
                handleHexChange('bg', e.target.value)
              }}
            />
            <input
              id="lab-bg-hex"
              type="text"
              dir="ltr"
              className="lab-hex-input"
              value={bgInput}
              onFocus={() => setActiveSlot('bg')}
              onChange={(e) => handleHexChange('bg', e.target.value)}
              maxLength={7}
            />
          </div>
          {bgInvalid && <span className="lab-field-err">{copy.invalidHex}</span>}
        </div>
      </div>

      <div className="lab-control-group">
        <div className="lab-presets-head">
          <span className="kicker lab-control-label">{copy.presetsLabel}</span>
          <div className="lab-pills" role="group" aria-label={copy.presetsLabel}>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={activeSlot === 'fg'}
              onClick={() => setActiveSlot('fg')}
            >
              {copy.fgLabel}
            </button>
            <button
              type="button"
              className="lab-pill"
              aria-pressed={activeSlot === 'bg'}
              onClick={() => setActiveSlot('bg')}
            >
              {copy.bgLabel}
            </button>
          </div>
        </div>
        <div className="lab-swatches">
          {brandPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="lab-swatch-btn"
              onClick={() => applyPreset(preset.hex)}
            >
              <span className="lab-swatch-dot" style={{ backgroundColor: preset.hex }} aria-hidden="true" />
              <span>{copy.presets[preset.id]}</span>
            </button>
          ))}
        </div>
      </div>

      {contrast && (
        <div className="lab-contrast-metrics" aria-live="polite">
          <div className="lab-ratio-box">
            <span className="kicker lab-control-label">{copy.ratioLabel}</span>
            <strong className="lab-ratio-val" dir="ltr">
              {contrast.ratio.toFixed(2)}:1
            </strong>
          </div>
          <div className="lab-wcag-badges">
            <span className={`lab-badge ${contrast.aaNormal ? 'is-pass' : 'is-fail'}`}>
              {copy.aaNormal}: {contrast.aaNormal ? copy.pass : copy.fail}
            </span>
            <span className={`lab-badge ${contrast.aaLarge ? 'is-pass' : 'is-fail'}`}>
              {copy.aaLarge}: {contrast.aaLarge ? copy.pass : copy.fail}
            </span>
            <span className={`lab-badge ${contrast.aaaNormal ? 'is-pass' : 'is-fail'}`}>
              {copy.aaaNormal}: {contrast.aaaNormal ? copy.pass : copy.fail}
            </span>
          </div>
        </div>
      )}

      <div
        className="lab-contrast-preview"
        style={{ backgroundColor: bgColor, color: fgColor }}
      >
        <h4
          className="lab-contrast-sample-heading"
          style={{ fontSize: `${clampEval.resolvedPx.toFixed(1)}px` }}
        >
          {copy.previewHeading}
        </h4>
        <p className="lab-contrast-sample-copy">{copy.previewCopy}</p>
      </div>

      <div className="lab-clamp-box">
        <div className="lab-presets-head">
          <span className="kicker lab-control-label">{copy.clampLabel}</span>
          <span className="lab-clamp-state">{copy.states[clampEval.clampedState]}</span>
        </div>

        <div className="lab-sliders-grid">
          <label className="lab-slider-field">
            <span className="lab-slider-meta">
              <span>{copy.viewportLabel}</span>
              <span dir="ltr">{viewportPx}px</span>
            </span>
            <input
              type="range"
              min={320}
              max={1440}
              step={16}
              value={viewportPx}
              onChange={(e) => setViewportPx(Number(e.target.value))}
            />
          </label>

          <label className="lab-slider-field">
            <span className="lab-slider-meta">
              <span>{copy.minLabel}</span>
              <span dir="ltr">{minRem.toFixed(2)}rem</span>
            </span>
            <input
              type="range"
              min={0.95}
              max={1.75}
              step={0.05}
              value={minRem}
              onChange={(e) => {
                const next = Number(e.target.value)
                setMinRem(next)
                if (next > maxRem) setMaxRem(next)
              }}
            />
          </label>

          <label className="lab-slider-field">
            <span className="lab-slider-meta">
              <span>{copy.maxLabel}</span>
              <span dir="ltr">{maxRem.toFixed(2)}rem</span>
            </span>
            <input
              type="range"
              min={1.4}
              max={3.0}
              step={0.05}
              value={maxRem}
              onChange={(e) => {
                const next = Number(e.target.value)
                setMaxRem(next)
                if (next < minRem) setMinRem(next)
              }}
            />
          </label>
        </div>

        <div className="lab-clamp-readout" dir="ltr">
          <code>{clampEval.cssValue}</code>
          <span>
            {copy.resolvedLabel}: {clampEval.resolvedPx.toFixed(1)}px
          </span>
        </div>
      </div>
    </div>
  )
}
