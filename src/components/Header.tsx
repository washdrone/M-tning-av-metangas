'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { LogoFull } from './Logo'

const tjanster = [
  { name: 'Utsläppsmätning', href: '/tjanster/utslappsmating-dronare' },
  { name: 'Metanmätning', href: '/tjanster/metanmatning' },
  { name: 'Metanmätning med drönare', href: '/tjanster/metanmatning-dronare' },
  { name: 'LDAR och läcksökning', href: '/tjanster/ldar-inspektion' },
  { name: 'OGI-kamera', href: '/tjanster/ogi-kamera' },
  { name: 'Gasmätning', href: '/tjanster/gasdetektion' },
  { name: 'Mätmetodik', href: '/tjanster/metodik' },
  { name: 'Rapporter och leveranser', href: '/tjanster/leveranser' },
]

const branscher = [
  { name: 'Deponier & avfall', href: '/branscher/deponier' },
  { name: 'Biogas', href: '/branscher/biogas' },
  { name: 'Reningsverk', href: '/branscher/reningsverk' },
  { name: 'Olja, gas & raffinaderier', href: '/branscher/olja-gas' },
  { name: 'Gruvdrift', href: '/branscher/gruva' },
  { name: 'Hamnar', href: '/branscher/hamnar' },
]

const navItems = [
  { name: 'Regelverk', href: '/compliance' },
  { name: 'Om oss', href: '/om-oss' },
  { name: 'Mätuppdrag', href: '/case' },
  { name: 'Kunskapsbank', href: '/blogg' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [tjansterOpen, setTjansterOpen] = useState(false)
  const [branscherOpen, setBranscherOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const headerRef = useRef<HTMLElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const tjansterRef = useRef<HTMLDivElement>(null)
  const branscherRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fix C1 & C2: Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)')
    const onResize = () => { if (media.matches) setMobileOpen(false) }
    media.addEventListener('change', onResize)
    return () => media.removeEventListener('change', onResize)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    function keepFocus(event: KeyboardEvent) {
      if (event.key !== 'Tab') return
      const nodes = Array.from(headerRef.current?.querySelectorAll<HTMLElement>('a[href], button') || [])
        .filter(node => node.getClientRects().length > 0)
      const first = nodes[0], last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener('keydown', keepFocus)
    return () => document.removeEventListener('keydown', keepFocus)
  }, [mobileOpen])

  // Fix M1: Click-outside handler for desktop dropdowns (replaces onBlur + setTimeout)
  const closeDropdowns = useCallback(() => {
    setTjansterOpen(false)
    setBranscherOpen(false)
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node
      if (
        tjansterOpen &&
        tjansterRef.current &&
        !tjansterRef.current.contains(target)
      ) {
        setTjansterOpen(false)
      }
      if (
        branscherOpen &&
        branscherRef.current &&
        !branscherRef.current.contains(target)
      ) {
        setBranscherOpen(false)
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (mobileOpen) mobileButtonRef.current?.focus()
        if (tjansterOpen) tjansterRef.current?.querySelector('button')?.focus()
        if (branscherOpen) branscherRef.current?.querySelector('button')?.focus()
        closeDropdowns()
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [tjansterOpen, branscherOpen, mobileOpen, closeDropdowns])

  return (
    <header ref={headerRef}
      className={`fixed top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-slate-200 bg-white/95 backdrop-blur-xl'
          : 'border-b border-slate-200 bg-white'
      }`}
    >
      <nav className="container-wide flex h-[var(--header-h)] items-center justify-between" aria-label="Huvudnavigation">
        <Link href="/" className="flex items-center border-0 outline-none ring-0 no-underline">
          <LogoFull className="h-8 sm:h-10 w-auto" />
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {/* Tjänster dropdown */}
          <div className="relative" ref={tjansterRef}>
            <button
              onClick={() => { setTjansterOpen(!tjansterOpen); setBranscherOpen(false) }}
              className="px-3 py-2 text-[14px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
              aria-expanded={tjansterOpen}
              aria-haspopup="true"
            >
              Tjänster
              <svg className="ml-1 inline-block h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            {tjansterOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white backdrop-blur-xl py-2 shadow-lg">
                <Link href="/tjanster" onClick={closeDropdowns} className="block px-4 py-2.5 text-[14px] text-slate-700 hover:text-slate-900 hover:bg-teal-50">
                  Alla tjänster
                </Link>
                <div className="my-1 border-t border-slate-200" />
                {tjanster.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeDropdowns} className="block px-4 py-2.5 text-[14px] text-slate-600 hover:text-slate-900 hover:bg-teal-50">
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Branscher dropdown */}
          <div className="relative" ref={branscherRef}>
            <button
              onClick={() => { setBranscherOpen(!branscherOpen); setTjansterOpen(false) }}
              className="px-3 py-2 text-[14px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
              aria-expanded={branscherOpen}
              aria-haspopup="true"
            >
              Branscher
              <svg className="ml-1 inline-block h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            {branscherOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white backdrop-blur-xl py-2 shadow-lg">
                <Link href="/branscher" onClick={closeDropdowns} className="block px-4 py-2.5 text-[14px] text-slate-700 hover:text-slate-900 hover:bg-teal-50">
                  Alla branscher
                </Link>
                <div className="my-1 border-t border-slate-200" />
                {branscher.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeDropdowns} className="block px-4 py-2.5 text-[14px] text-slate-600 hover:text-slate-900 hover:bg-teal-50">
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-[14px] font-medium text-slate-600 hover:text-slate-900 transition-colors">
              {item.name}
            </Link>
          ))}
          <div className="ml-3 flex items-center gap-3">
            <Link href="/faq" className="text-[14px] font-medium text-slate-600 hover:text-slate-900 transition-colors">
              FAQ
            </Link>
            <Link href="/kontakt" className="btn-primary btn-sm">
              Begär mätupplägg
            </Link>
          </div>
        </div>

        <button
          ref={mobileButtonRef}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-700 hover:text-slate-900 xl:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Stäng meny' : 'Öppna meny'}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {/* Fix C1 & C2: Mobile menu – fixed overlay with internal scroll */}
      {mobileOpen && (
        <div id="mobile-navigation" className="fixed inset-x-0 top-[var(--header-h)] h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-slate-200 bg-white backdrop-blur-xl xl:hidden">
          <div className="space-y-1 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
            <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-600">Tjänster</p>
            <Link href="/tjanster" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-800 hover:bg-teal-50">
              Alla tjänster
            </Link>
            {tjanster.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-teal-50">
                {item.name}
              </Link>
            ))}
            <div className="my-3 border-t border-slate-200" />
            <p className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-600">Branscher</p>
            <Link href="/branscher" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-800 hover:bg-teal-50">
              Alla branscher
            </Link>
            {branscher.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-teal-50">
                {item.name}
              </Link>
            ))}
            <div className="my-3 border-t border-slate-200" />
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 hover:bg-teal-50">
                {item.name}
              </Link>
            ))}
            <Link href="/faq" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-teal-50">
              FAQ
            </Link>
            <div className="pt-3">
              <Link href="/kontakt" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                Begär mätupplägg
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
