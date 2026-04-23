import Link from 'next/link'
import useInView from '../hooks/useInView'
import ROICalculator from './ROICalculator'

export default function ROIEmbed() {
  const [ref, inView] = useInView({ threshold: 0.08 })

  return (
    <section id="roi" className="py-28 md:py-40 border-t border-navy/10 bg-cream-deep/30">
      <div className="container-institutional">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 fade-in-up ${
            inView ? 'in-view' : ''
          }`}
        >
          {/* Editorial column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-navy/40" />
              <span className="eyebrow">03 — The Leak Detector</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight text-navy mb-10">
              Quantify the
              <br />
              <span className="italic font-normal">invisible loss.</span>
            </h2>

            <p className="text-navy/70 text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Most operations bleed capital in places that never appear on a P&amp;L. Our
              Enterprise Efficiency Calculator identifies the labor leak and revenue at risk —
              a precise measurement of what infrastructure failure is costing you, annualized.
            </p>

            <div className="border-t border-navy/10 pt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl text-emerald leading-none">01</span>
                <div>
                  <div className="font-display text-lg text-navy">Annual Labor Leak</div>
                  <div className="text-sm text-navy/60 mt-1">
                    Manual operations priced at opportunity cost.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl text-emerald leading-none">02</span>
                <div>
                  <div className="font-display text-lg text-navy">Revenue at Risk</div>
                  <div className="text-sm text-navy/60 mt-1">
                    Pipeline attrition from response latency.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl text-emerald leading-none">03</span>
                <div>
                  <div className="font-display text-lg text-navy">Recoverable Capital</div>
                  <div className="text-sm text-navy/60 mt-1">
                    What systems architecture reclaims.
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/calculator"
              className="inline-flex items-center gap-3 mt-12 text-xs uppercase tracking-institutional font-semibold text-navy border-b border-navy pb-1 hover:text-emerald hover:border-emerald transition-colors"
            >
              Open in Full Screen
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 5H13M13 5L9 1M13 5L9 9" />
              </svg>
            </Link>
          </div>

          {/* Calculator embed */}
          <div className="lg:col-span-7">
            <ROICalculator compact />
          </div>
        </div>
      </div>
    </section>
  )
}
