import useInView from '../hooks/useInView'

export default function Philosophy() {
  const [ref, inView] = useInView({ threshold: 0.15 })

  return (
    <section id="philosophy" className="py-28 md:py-40 border-t border-navy/10">
      <div className="container-institutional">
        {/* Section header */}
        <div
          ref={ref}
          className={`max-w-3xl mb-20 md:mb-28 fade-in-up ${inView ? 'in-view' : ''}`}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-navy/40" />
            <span className="eyebrow">01 — The Philosophy</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight text-navy">
            Two disciplines.
            <br />
            <span className="italic font-normal">One doctrine.</span>
          </h2>
        </div>

        {/* Two-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-navy/10">
          {/* PILLAR */}
          <div
            className={`py-14 md:py-20 md:pr-16 border-b md:border-b-0 md:border-r border-navy/10 fade-in-up delay-1 ${
              inView ? 'in-view' : ''
            }`}
          >
            <div className="flex items-baseline gap-6 mb-10">
              <span className="font-display text-7xl md:text-8xl text-navy leading-none">I</span>
              <div>
                <div className="eyebrow mb-1">Pillar</div>
                <div className="font-display text-2xl text-navy italic font-normal">
                  Foundation &amp; Structure
                </div>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-navy/75 max-w-md">
              We build the rigid, automated frameworks that support institutional scale.
              Every workflow, every integration, every data flow — engineered as load-bearing
              infrastructure, not ornamentation.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {['Systems Engineering', 'CRM Architecture', 'Data Integrity'].map((t) => (
                <span key={t} className="text-xs uppercase tracking-institutional text-navy/60">
                  — {t}
                </span>
              ))}
            </div>
          </div>

          {/* PAX */}
          <div
            className={`py-14 md:py-20 md:pl-16 fade-in-up delay-2 ${
              inView ? 'in-view' : ''
            }`}
          >
            <div className="flex items-baseline gap-6 mb-10">
              <span className="font-display text-7xl md:text-8xl text-navy leading-none">II</span>
              <div>
                <div className="eyebrow mb-1">Pax</div>
                <div className="font-display text-2xl text-navy italic font-normal">
                  Efficiency &amp; Peace
                </div>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-navy/75 max-w-md">
              We provide the operational freedom that allows leadership to focus on
              high-leverage strategy. No dashboards to babysit, no fires to chase — a quiet,
              compounding system that runs beneath the work.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {['Operational Freedom', 'Autonomous Ops', 'Strategic Clarity'].map((t) => (
                <span key={t} className="text-xs uppercase tracking-institutional text-navy/60">
                  — {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
