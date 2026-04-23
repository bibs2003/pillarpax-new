import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useCalendly } from './CalendlyContext'

export default function Nav() {
  const { open } = useCalendly()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-navy/10' : 'bg-transparent'
      }`}
    >
      <div className="container-institutional flex items-center justify-between py-5">
        {/* Wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Pillar & Pax Advisory Group Logo"
            width={1080}
            height={1350}
            priority
            className="h-9 w-auto sm:h-10 flex-shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base text-navy tracking-tight">
              Pillar &amp; Pax
            </span>
            <span className="text-[0.6rem] text-navy/50 uppercase tracking-institutional mt-0.5 hidden sm:block">
              Advisory Group
            </span>
          </div>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          <a href="/#philosophy" className="text-xs uppercase tracking-institutional text-navy/70 hover:text-navy transition-colors">
            Philosophy
          </a>
          <a href="/#services" className="text-xs uppercase tracking-institutional text-navy/70 hover:text-navy transition-colors">
            Services
          </a>
          <Link href="/calculator" className="text-xs uppercase tracking-institutional text-navy/70 hover:text-navy transition-colors">
            Calculator
          </Link>
        </div>

        {/* CTA */}
        <button
          onClick={open}
          className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-institutional font-semibold text-navy border-b border-navy pb-1 hover:text-emerald hover:border-emerald transition-colors"
        >
          Request Consultation
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M0 5H13M13 5L9 1M13 5L9 9" />
          </svg>
        </button>
      </div>
    </nav>
  )
}
