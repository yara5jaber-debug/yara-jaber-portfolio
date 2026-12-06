import type { SVGProps } from 'react'

// The custom calligraphic capital J of the YARA JABER signature, drawn as vector shapes.
// Filled shapes = the thick strokes; hairline paths = the thin flourishes (top loop, inner curl, lower loop).
// overflow:visible means no part of the artwork can ever be clipped. Colour comes from CSS (currentColor).
export default function BrandJ(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="90 0 450 500" aria-hidden="true" focusable="false" {...props}>
      <g fill="currentColor">
        {/* main stem, swelling in the middle and sweeping into the lower loop */}
        <path d="M486 58C482 130 470 210 452 280C436 350 410 410 360 450C330 474 290 486 245 484C290 470 330 440 355 400C385 350 402 300 414 240C428 190 468 120 480 64Z" />
        {/* upper swash */}
        <path d="M466 52C400 18 300 0 232 42C192 70 192 150 224 205C244 240 274 262 312 268C300 262 276 244 258 205C238 160 246 100 290 70C340 38 410 40 466 52Z" />
        {/* inner curl (disc with a small notch) */}
        <path fillRule="evenodd" d="M314 182a36 36 0 1 0 72 0a36 36 0 1 0-72 0ZM354 206a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z" />
        {/* lower crescent ending in a teardrop */}
        <path d="M190 256C245 252 292 288 286 342C282 382 236 408 178 391C218 383 246 358 250 326C254 292 228 262 190 256Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M466 52C490 40 508 22 525 28C538 33 528 52 505 50C490 48 482 52 480 62" />
        <path d="M312 268C362 280 404 252 402 214C400 192 388 184 376 190" />
        <path d="M262 481C190 486 112 452 98 382C86 322 120 262 190 256" />
      </g>
    </svg>
  )
}