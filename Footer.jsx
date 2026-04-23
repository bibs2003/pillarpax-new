import Image from 'next/image'
import { useCalendly } from './CalendlyContext'

export default function Footer() {
  const { open } = useCalendly()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-navy/10 bg-cream pt-24 pb-10">
      <div className="container-institutional">
        {/* Closing CTA block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-20 border-b border-navy/10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-navy/40" />
              <span className="eyebrow">04 — Private Engagement</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight text-navy mb-8 max-w-2xl">
              When the operation is ready
              <br />
              <span className="italic font-normal">to scale without friction.</span>
            </h2>
            <button onClick={open} className="btn-emerald">
              Request a Private Consultation
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M0 5H15M15 5L11 1M15 5L11 9" />
              </svg>
            </button>
          </div>

          <div className="lg:col-span-5 lg:pl-12 lg:border-l lg:border-navy/10">
            <div className="eyebrow mb-5">Offices</div>
            <div className="space-y-6">
              <div>
                <div className="font-display text-xl text-navy">New York</div>
                <div className="text-sm text-navy/60 mt-1">Flatiron District</div>
              </div>
              <div>
                <div className="font-display text-xl text-navy">Philadelphia</div>
                <div className="text-sm text-navy/60 mt-1">Rittenhouse</div>
              </div>
            </div>
          </div>
        </div>

        {/* Base bar */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Pillar & Pax Advisory Group Logo"
              width={1080}
              height={1350}
              priority
              className="h-8 w-auto sm:h-9 flex-shrink-0"
            />
            <div className="text-xs text-navy/70">
              Pillar &amp; Pax Advisory Group <span className="text-navy/30 mx-2">|</span> New York
              • Philadelphia
            </div>
          </div>

          <div className="flex items-center gap-8">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-institutional text-navy/60 hover:text-navy transition-colors inline-flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <div className="text-[0.65rem] uppercase tracking-institutional text-navy/40">
              © {year}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
