import Head from 'next/head'
import Link from 'next/link'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ROICalculator from '../components/ROICalculator'
import useInView from '../hooks/useInView'

export default function CalculatorPage() {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <>
      <Head>
        <title>Enterprise Efficiency Calculator — Pillar &amp; Pax Advisory Group</title>
        <meta
          name="description"
          content="Identify the operational leak draining your enterprise. The Pillar & Pax Enterprise Efficiency Calculator quantifies your annual labor leak and revenue at risk."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Nav />

      <main className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container-institutional">
          {/* Header */}
          <div
            ref={ref}
            className={`max-w-3xl mb-20 md:mb-24 fade-in-up ${inView ? 'in-view' : ''}`}
          >
            <div className="flex items-center gap-4 mb-8">
              <Link
                href="/"
                className="text-[0.65rem] uppercase tracking-institutional text-navy/50 hover:text-navy transition-colors"
              >
                ← Return to Pillar &amp; Pax
              </Link>
            </div>

            <div className="eyebrow mb-6">The Leak Detector</div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-navy mb-8">
              Enterprise Efficiency
              <br />
              <span className="italic font-normal">Calculator.</span>
            </h1>
            <p className="text-lg text-navy/70 max-w-2xl leading-relaxed">
              A private diagnostic for executives who suspect their operation is quietly
              bleeding capital. In five minutes, we quantify your annual labor leak, revenue
              at risk, and the capital recoverable through systems architecture.
            </p>
          </div>

          {/* Calculator */}
          <div
            className={`max-w-3xl mx-auto fade-in-up delay-1 ${inView ? 'in-view' : ''}`}
          >
            <ROICalculator />
          </div>

          {/* Disclosure */}
          <div className="max-w-3xl mx-auto mt-10 text-center">
            <p className="text-[0.7rem] text-navy/40 uppercase tracking-institutional">
              Figures are indicative. Final diagnostics require engagement.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
