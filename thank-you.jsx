import Head from 'next/head'
import Link from 'next/link'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import useInView from '../hooks/useInView'

export default function ThankYou() {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <>
      <Head>
        <title>Consultation Confirmed — Pillar &amp; Pax Advisory Group</title>
        <meta
          name="description"
          content="Your private consultation with Pillar & Pax Advisory Group is confirmed. We look forward to speaking with you."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Prevent indexing of the thank-you page */}
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Nav />

      <main className="min-h-screen flex flex-col">
        {/* Hero block */}
        <section className="flex-1 flex items-center pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="container-institutional w-full">
            <div
              ref={ref}
              className={`max-w-4xl fade-in-up ${inView ? 'in-view' : ''}`}
            >
              {/* Confirmation signal */}
              <div className="flex items-center gap-5 mb-14">
                <div className="w-10 h-10 border border-emerald flex items-center justify-center flex-shrink-0">
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.8"
                  >
                    <path strokeLinecap="square" strokeLinejoin="miter" d="M1 6l4 4L15 1" />
                  </svg>
                </div>
                <span className="eyebrow text-emerald" style={{ opacity: 1 }}>
                  Consultation Confirmed
                </span>
              </div>

              {/* Headline */}
              <h1
                className={`font-display text-[2.5rem] sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-navy mb-10 fade-in-up delay-1 ${
                  inView ? 'in-view' : ''
                }`}
              >
                We'll be in touch
                <br />
                <span className="italic font-normal">before we meet.</span>
              </h1>

              {/* Sub-copy */}
              <p
                className={`text-lg sm:text-xl text-navy/70 max-w-2xl leading-relaxed mb-16 fade-in-up delay-2 ${
                  inView ? 'in-view' : ''
                }`}
              >
                A calendar invite has been sent to your inbox. Our team will review your
                profile ahead of the call so we arrive prepared — not to pitch, but to
                diagnose.
              </p>

              {/* What to expect */}
              <div
                className={`border-t border-navy/10 pt-14 mb-16 fade-in-up delay-2 ${
                  inView ? 'in-view' : ''
                }`}
              >
                <div className="eyebrow mb-10">What happens next</div>
                <div className="grid grid-cols-1 md:grid-cols-3 border border-navy/10">
                  {[
                    {
                      step: '01',
                      title: 'Pre-Call Brief',
                      body:
                        'We review your operation before the call. No cold conversations — we arrive with a point of view.'
                    },
                    {
                      step: '02',
                      title: 'The Consultation',
                      body:
                        'A focused 30-minute diagnostic. We identify the highest-leverage point of friction in your current infrastructure.'
                    },
                    {
                      step: '03',
                      title: 'The Recommendation',
                      body:
                        'Within 24 hours of the call, you receive a concise written assessment — no deck, no fluff.'
                    }
                  ].map((item, idx) => (
                    <div
                      key={item.step}
                      className={`p-8 md:p-10 ${
                        idx < 2 ? 'border-b md:border-b-0 md:border-r border-navy/10' : ''
                      }`}
                    >
                      <div className="font-display text-4xl text-navy/10 mb-6 leading-none">
                        {item.step}
                      </div>
                      <div className="font-display text-xl text-navy mb-3">{item.title}</div>
                      <p className="text-sm text-navy/65 leading-relaxed">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closing note + back link */}
              <div
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 fade-in-up delay-3 ${
                  inView ? 'in-view' : ''
                }`}
              >
                <div className="max-w-md">
                  <p className="text-navy/60 text-sm leading-relaxed">
                    If you need to reschedule or have anything to share ahead of the call,
                    reply directly to your confirmation email. We read every message.
                  </p>
                </div>

                <Link
                  href="/"
                  className="inline-flex items-center gap-3 text-xs uppercase tracking-institutional font-semibold text-navy border-b border-navy pb-1 hover:text-emerald hover:border-emerald transition-colors flex-shrink-0"
                >
                  Return to Pillar &amp; Pax
                  <svg
                    width="14"
                    height="10"
                    viewBox="0 0 14 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M0 5H13M13 5L9 1M13 5L9 9" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Hairline rule before footer */}
        <div className="h-px bg-navy/10" />
      </main>

      <Footer />
    </>
  )
}
