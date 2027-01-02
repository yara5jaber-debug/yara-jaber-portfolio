'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePrefs } from './PrefsProvider'
import { site } from '@/lib/site'

const ids = ['home', 'about', 'projects', 'experience', 'services', 'lab', 'contact'] as const
const tracked: readonly [string, (typeof ids)[number]][] = [
  ['home', 'home'],
  ['about', 'about'],
  ['projects', 'projects'],
  ['experience', 'experience'],
  ['services', 'services'],
  ['lab', 'lab'],
  ['contact', 'contact'],
]

const routeMap: Record<(typeof ids)[number], string> = {
  home: '/',
  about: '/about',
  projects: '/projects',
  experience: '/experience',
  services: '/services',
  lab: '/lab',
  contact: '/contact',
}

export default function Nav() {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<(typeof ids)[number]>('home')
  const [scrolled, setScrolled] = useState(false)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let raf = 0
    const elements = (pathname === '/' ? tracked : [])
      .map(([elId, navId]) => {
        const el = document.getElementById(elId)
        return el ? { el, navId } : null
      })
      .filter((x): x is { el: HTMLElement; navId: (typeof ids)[number] } => x !== null)

    const update = () => {
      setScrolled(window.scrollY > 8)
      if (elements.length === 0) return

      const doc = document.documentElement
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(elements[elements.length - 1].navId)
        return
      }

      const threshold = window.innerHeight * 0.4
      let next: (typeof ids)[number] = elements[0].navId
      for (const item of elements) {
        if (item.el.getBoundingClientRect().top <= threshold) {
          next = item.navId
        }
      }
      setActive(next)
    }

    const schedule = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        update()
      })
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [pathname])

  useLayoutEffect(() => {
    const drawer = drawerRef.current
    if (!open || !drawer) return
    const desktop = window.matchMedia('(min-width: 80rem)')
    const trigger = menuBtnRef.current
    const logo = logoRef.current
    const root = document.documentElement
    const body = document.body
    const x = window.scrollX
    const y = window.scrollY
    const previousRootOverflow = root.style.overflow
    const previousBody = {
      position: body.style.position,
      top: body.style.top,
      insetInline: body.style.insetInline,
      width: body.style.width,
    }

    root.style.overflow = 'hidden'
    Object.assign(body.style, { position: 'fixed', top: `-${y}px`, insetInline: '0', width: '100%' })
    drawer.showModal()
    drawer.querySelector<HTMLElement>('.mobile-links a')?.focus({ preventScroll: true })

    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      drawer.close()
      root.style.overflow = previousRootOverflow
      Object.assign(body.style, previousBody)
      window.scrollTo({ left: x, top: y, behavior: 'instant' })
      const restoreTarget = desktop.matches ? logo : trigger
      restoreTarget?.focus({ preventScroll: true })
    }
  }, [open])

  const exactPage = ids.find((id) => routeMap[id] === pathname)
  const current = pathname === '/' ? active : exactPage ?? (pathname.startsWith('/projects/') ? 'projects' : undefined)
  const links = (mobile: boolean) => ids.map((id) => (
    <Link
      key={id}
      href={routeMap[id]}
      prefetch={false}
      className="nav-link"
      aria-current={current === id ? (exactPage === id ? 'page' : 'location') : undefined}
      onNavigate={mobile ? () => setOpen(false) : undefined}
    >
      {t.nav[id]}
    </Link>
  ))
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/95 backdrop-blur' : ''}`}>
        <div className="mx-auto flex h-20 max-w-[1280px] items-center gap-6 px-6 lg:px-10">
          <Link ref={logoRef} href="/#home" className="logo" dir="ltr"><span aria-hidden="true">YJ<span className="text-accent">.</span></span><span className="sr-only">{t.homeAria}</span></Link>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-line xl:block" />
          <nav aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary'} className="hidden items-center gap-8 xl:flex">{links(false)}</nav>
          <div className="ms-auto flex items-center gap-2 xl:ms-0">
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t.theme}>
              {theme === 'light'
                ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z" /></svg>
                : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></svg>}
            </button>
            <button type="button" className="icon-btn px-3 text-sm font-medium" onClick={toggleLang} aria-label={`${t.langShort} — ${t.langLabel}`}>{t.langShort}</button>
            {/* wrapper hides the button on phones: .btn sets display itself, so `hidden` cannot be put on the link directly */}
            <span className="hidden md:block"><a href={`mailto:${site.email}`} className="btn btn-solid whitespace-nowrap !py-2.5">{t.getInTouch}</a></span>
            <button ref={menuBtnRef} type="button" className="icon-btn xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-haspopup="dialog" aria-label={t.menu} onClick={() => { if (!window.matchMedia('(min-width: 80rem)').matches) setOpen(true) }}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={drawerRef}
        id="mobile-nav"
        className="mobile-drawer"
        aria-label={t.menu}
        onCancel={(event) => { event.preventDefault(); setOpen(false) }}
        onClick={(event) => { if (event.currentTarget === event.target) setOpen(false) }}
      >
        <button type="button" className="icon-btn mobile-drawer-close" aria-label={t.askSection.close} onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="mobile-drawer-content border-t border-line bg-bg px-6 pb-6">
          <nav aria-label={lang === 'ar' ? 'التنقل على الجوال' : 'Mobile'} className="mobile-links flex flex-col">{links(true)}</nav>
          <a href={`mailto:${site.email}`} className="btn btn-solid mt-5 w-full justify-center" onClick={() => setOpen(false)}>{t.getInTouch}</a>
        </div>
      </dialog>
    </>
  )
}
