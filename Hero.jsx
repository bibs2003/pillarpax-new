import useInView from '../hooks/useInView'
import { useCalendly } from './CalendlyContext'

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.12 })
  const { open } = useCalendly()

  return (
    <header className="relative pt-40 pb-28 md:pt-52 md:pb-40 overflow-hidden">
      {/* Faint architectural grid — institutional backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0A192F 1px, transparent 1px), linear-gradient(to bottom, #0A192F 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      <div className="container-institutional relative">
        {/* Editorial meta row */}
        <div
          ref={ref}
          className={`flex items-center gap-4 mb-12 fade-in-up ${inView ? 'in-view' : ''}`}
        >
          <div className="w-12 h-px bg-navy/40" />
          <span className="eyebrow">Est. Advisory — New York · Philadelphia</span>
        </div>

        {/* Headline */}
        <h1
          className={`font-display text-[2.5rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.05] tracking-tight text-navy max-w-5xl fade-in-up delay-1 ${
            inView ? 'in-view' : ''
          }`}
        >
          Systems Architecture
          <br />
          <span className="italic font-normal">for the Modern Enterprise.</span>
        </h1>

        {/* Sub-headline */}
        <p
          className={`mt-10 text-lg sm:text-xl text-navy/70 max-w-2xl leading-relaxed fade-in-up delay-2 ${
            inView ? 'in-view' : ''
          }`}
        >
          We deconstruct operational friction and replace it with autonomous, scalable
          systems. Precision-engineered growth for elite organizations.
        </p>

        {/* CTAs */}
        <div
          className={`mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-5 fade-in-up delay-3 ${
            inView ? 'in-view' : ''
          }`}
        >
          <button onClick={open} className="btn-emerald">
            Request a Private Consultation
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M0 5H15M15 5L11 1M15 5L11 9" />
            </svg>
          </button>
          <a href="#philosophy" className="text-xs uppercase tracking-institutional font-semibold text-navy/70 hover:text-navy transition-colors border-b border-navy/30 pb-1">
            Our Philosophy
          </a>
        </div>

        {/* Institutional signal row */}
        <div
          className={`mt-24 pt-10 border-t border-navy/10 grid grid-cols-2 md:grid-cols-4 gap-10 fade-in-up delay-3 ${
            inView ? 'in-view' : ''
          }`}
        >
          {[
            { k: 'Engagement', v: 'By Referral' },
            { k: 'Clientele', v: 'PE-Backed · Enterprise' },
            { k: 'Practice', v: 'Systems · Automation' },
            { k: 'Footprint', v: 'NY · PHL' }
          ].map((item) => (
            <div key={item.k}>
              <div className="eyebrow mb-2">{item.k}</div>
              <div className="font-display text-base text-navy">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
