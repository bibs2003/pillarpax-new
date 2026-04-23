import { useState } from 'react'
import useInView from '../hooks/useInView'

const services = [
  {
    index: '01',
    title: 'Revenue Architecture',
    subtitle: 'Marketing &amp; CRM Automation',
    description:
      'We rebuild the revenue engine from first principles — lead capture, nurturing sequences, pipeline instrumentation, and attribution. Engineered so that every qualified opportunity is observed, routed, and followed up with institutional precision.',
    disciplines: ['HubSpot · Salesforce', 'Attribution Modeling', 'Lifecycle Orchestration']
  },
  {
    index: '02',
    title: 'Operational Infrastructure',
    subtitle: 'n8n Workflows &amp; AI Integration',
    description:
      'Autonomous back-office systems powered by n8n, custom APIs, and modern AI. We replace human coordination with resilient workflows — the connective tissue between your tools, your data, and your decisions.',
    disciplines: ['n8n · Custom APIs', 'AI Integration', 'Workflow Resilience']
  },
  {
    index: '03',
    title: 'Strategic Advisory',
    subtitle: 'Fractional CTO &amp; Systems Consulting',
    description:
      'A senior technical partner embedded beside your executive team. Architecture review, vendor selection, technical due diligence, and the quiet counsel required when operational decisions have nine-figure consequences.',
    disciplines: ['Fractional CTO', 'Technical Due Diligence', 'Board Advisory']
  }
]

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="py-28 md:py-40 border-t border-navy/10">
      <div className="container-institutional">
        {/* Header */}
        <div
          ref={ref}
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-20 fade-in-up ${
            inView ? 'in-view' : ''
          }`}
        >
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-navy/40" />
              <span className="eyebrow">02 — The Practice</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight text-navy max-w-3xl">
              Three mandates.
              <br />
              <span className="italic font-normal">Every engagement.</span>
            </h2>
          </div>
          <p className="text-navy/70 text-base max-w-sm leading-relaxed">
            Each practice area operates independently and compounds together. We rarely
            engage on just one.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-navy/10">
          {/* Left — service index (click to activate) */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-navy/10">
            {services.map((svc, idx) => {
              const isActive = active === idx
              return (
                <button
                  key={svc.index}
                  onClick={() => setActive(idx)}
                  className={`w-full text-left px-8 md:px-12 py-10 border-b border-navy/10 last:border-b-0 transition-colors duration-300 group ${
                    isActive ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-cream-deep'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div
                        className={`text-[0.65rem] uppercase tracking-institutional font-medium mb-3 ${
                          isActive ? 'text-emerald' : 'text-navy/50'
                        }`}
                      >
                        {svc.index}
                      </div>
                      <div
                        className={`font-display text-2xl md:text-3xl leading-tight ${
                          isActive ? 'text-cream' : 'text-navy'
                        }`}
                      >
                        {svc.title}
                      </div>
                      <div
                        className={`text-xs uppercase tracking-institutional mt-3 ${
                          isActive ? 'text-cream/60' : 'text-navy/50'
                        }`}
                        dangerouslySetInnerHTML={{ __html: svc.subtitle }}
                      />
                    </div>
                    <div
                      className={`mt-3 w-8 h-8 border flex items-center justify-center flex-shrink-0 transition-colors ${
                        isActive
                          ? 'border-emerald bg-emerald text-navy'
                          : 'border-navy/20 text-navy/50 group-hover:border-navy/60'
                      }`}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M0 5H9M9 5L5 1M9 5L5 9" />
                      </svg>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right — active service detail */}
          <div
            key={active}
            className="lg:col-span-7 p-10 md:p-16 bg-cream-deep/40 fade-in-up in-view"
            style={{ animation: 'fadeIn 0.5s ease' }}
          >
            <div className="eyebrow mb-6">Mandate {services[active].index}</div>
            <h3 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-8 max-w-xl">
              {services[active].title}
            </h3>
            <p className="text-navy/75 text-base md:text-lg leading-relaxed max-w-xl mb-12">
              {services[active].description}
            </p>

            <div className="border-t border-navy/10 pt-8">
              <div className="eyebrow mb-5">Core Disciplines</div>
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                {services[active].disciplines.map((d) => (
                  <span key={d} className="text-sm text-navy font-medium">
                    — {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
