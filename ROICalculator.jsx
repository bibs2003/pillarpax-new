import { useState } from 'react'
import { useCalendly } from './CalendlyContext'

const revenueRanges = [
  { value: 5000, label: '$5k' },
  { value: 10000, label: '$10k' },
  { value: 25000, label: '$25k' },
  { value: 50000, label: '$50k' },
  { value: 100000, label: '$100k' },
  { value: 250000, label: '$250k' },
  { value: 500000, label: '$500k+' }
]

const responseTimeOptions = [
  { value: '<15m', label: 'Under 15 minutes', penalty: 0 },
  { value: '15-60m', label: '15 to 60 minutes', penalty: 0.2 },
  { value: '1h-4h', label: '1 to 4 hours', penalty: 0.4 },
  { value: '24h+', label: '24 hours or more', penalty: 0.4 }
]

const teamSizeOptions = [
  { value: '1', label: 'Founder-led' },
  { value: '2-5', label: '2 – 5 operators' },
  { value: '6+', label: '6+ operators' }
]

const HOURLY_RATE = 50
const WEEKS_PER_YEAR = 52
const RECOVERY_RATE = 0.7

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

/**
 * Pillar & Pax — Enterprise Efficiency Calculator ("The Leak Detector")
 *
 * Compact prop lets the homepage embed use a smaller layout;
 * the /calculator page renders the full version.
 */
export default function ROICalculator({ compact = false }) {
  const { open: openCalendly } = useCalendly()

  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    monthlyRevenue: 50000,
    weeklyHours: 20,
    responseTime: '15-60m',
    teamSize: '1',
    name: '',
    email: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const calculateMetrics = () => {
    const annualLaborLeak = formData.weeklyHours * WEEKS_PER_YEAR * HOURLY_RATE
    const selected = responseTimeOptions.find((o) => o.value === formData.responseTime)
    const penaltyRate = selected?.penalty || 0
    const monthlyRevenueLeak = formData.monthlyRevenue * penaltyRate
    const annualRevenueLeak = monthlyRevenueLeak * 12
    const efficiencyGain = annualLaborLeak * RECOVERY_RATE
    return {
      annualLaborLeak,
      annualRevenueLeak,
      efficiencyGain,
      totalAnnualLoss: annualLaborLeak + annualRevenueLeak
    }
  }

  const metrics = calculateMetrics()

  const handleSliderChange = (field, value) =>
    setFormData((p) => ({ ...p, [field]: Number(value) }))

  const handleSelectChange = (field, value) =>
    setFormData((p) => ({ ...p, [field]: value }))

  const handleNext = () => currentStep < 5 && setCurrentStep((p) => p + 1)
  const handleBack = () => currentStep > 0 && setCurrentStep((p) => p - 1)

  const handleSubmit = async () => {
    if (!formData.name || !formData.email) return
    setIsSubmitting(true)
    try {
      // Webhook wiring — replace with live endpoint when n8n flow is deployed
      // await fetch(WEBHOOK_URL, { ... })
      await new Promise((r) => setTimeout(r, 600))
      setIsSubmitted(true)
    } catch (err) {
      console.error('Submission error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = ((currentStep + 1) / 6) * 100

  // -----------------------------
  // Step renderers
  // -----------------------------
  const StepHeader = ({ step, title, subtitle }) => (
    <div className="mb-12">
      <div className="eyebrow mb-4">Step {String(step + 1).padStart(2, '0')} / 06</div>
      <h3 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-4 max-w-xl">
        {title}
      </h3>
      <p className="text-navy/60 text-base max-w-lg">{subtitle}</p>
    </div>
  )

  const renderRevenueStep = () => (
    <div>
      <StepHeader
        step={0}
        title="What is your monthly revenue?"
        subtitle="Indicative. Used to scale your potential recovery."
      />

      <div className="border-t border-navy/10 pt-10">
        <div className="flex items-baseline justify-between mb-6">
          <span className="eyebrow">Monthly Revenue</span>
          <span className="font-display text-5xl md:text-6xl text-navy">
            {formData.monthlyRevenue >= 500000
              ? '$500k+'
              : formatCurrency(formData.monthlyRevenue)}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max={revenueRanges.length - 1}
          value={revenueRanges.findIndex((r) => r.value === formData.monthlyRevenue)}
          onChange={(e) =>
            handleSliderChange('monthlyRevenue', revenueRanges[e.target.value].value)
          }
          className="pp-slider mt-6"
        />

        <div className="flex justify-between text-[0.65rem] uppercase tracking-institutional text-navy/40 mt-4">
          {revenueRanges.map((r) => (
            <span
              key={r.value}
              className={formData.monthlyRevenue === r.value ? 'text-emerald font-medium' : ''}
            >
              {r.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )

  const renderHoursStep = () => (
    <div>
      <StepHeader
        step={1}
        title="How many hours weekly on manual administration?"
        subtitle="Lead follow-up, data entry, scheduling, and repetitive work."
      />

      <div className="border-t border-navy/10 pt-10">
        <div className="flex items-baseline justify-between mb-6">
          <span className="eyebrow">Weekly Hours</span>
          <span className="font-display text-5xl md:text-6xl text-navy">
            {formData.weeklyHours}
            <span className="text-xl text-navy/40 ml-2">hrs</span>
          </span>
        </div>

        <input
          type="range"
          min="5"
          max="40"
          step="5"
          value={formData.weeklyHours}
          onChange={(e) => handleSliderChange('weeklyHours', e.target.value)}
          className="pp-slider mt-6"
        />

        <div className="flex justify-between text-[0.65rem] uppercase tracking-institutional text-navy/40 mt-4">
          <span>5h</span>
          <span>10h</span>
          <span>20h</span>
          <span>30h</span>
          <span>40h+</span>
        </div>
      </div>
    </div>
  )

  const renderResponseTimeStep = () => (
    <div>
      <StepHeader
        step={2}
        title="How quickly does your team respond to inbound?"
        subtitle="Speed compounds. 78% of buyers convert to the first qualified responder."
      />

      <div className="space-y-3">
        {responseTimeOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSelectChange('responseTime', opt.value)}
            data-selected={formData.responseTime === opt.value}
            className="pp-choice"
          >
            <div className="flex items-center justify-between">
              <span>{opt.label}</span>
              {formData.responseTime === opt.value && (
                <span className="text-[0.65rem] uppercase tracking-institutional text-emerald">
                  Selected
                </span>
              )}
            </div>
            {opt.penalty > 0 && (
              <div className="text-[0.7rem] text-navy/50 mt-2">
                Estimated leakage — {opt.penalty * 100}% of pipeline
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )

  const renderTeamSizeStep = () => (
    <div>
      <StepHeader
        step={3}
        title="How large is the team behind the operation?"
        subtitle="We calibrate recovery against your organizational scale."
      />

      <div className="space-y-3">
        {teamSizeOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSelectChange('teamSize', opt.value)}
            data-selected={formData.teamSize === opt.value}
            className="pp-choice"
          >
            <div className="flex items-center justify-between">
              <span>{opt.label}</span>
              {formData.teamSize === opt.value && (
                <span className="text-[0.65rem] uppercase tracking-institutional text-emerald">
                  Selected
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )

  const renderLeadCaptureStep = () => (
    <div>
      <StepHeader
        step={4}
        title="Where should we deliver the analysis?"
        subtitle="Your complete leak report is generated privately and delivered once."
      />

      <div className="space-y-8">
        <div>
          <label className="eyebrow block mb-2">Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            placeholder="Alexandra Sterling"
            className="pp-input"
          />
        </div>

        <div>
          <label className="eyebrow block mb-2">Work Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            placeholder="a.sterling@enterprise.com"
            className="pp-input"
          />
        </div>
      </div>

      <div className="mt-10 border-t border-navy/10 pt-6">
        <div className="eyebrow mb-4">Deliverables</div>
        <ul className="space-y-2 text-sm text-navy/75">
          {[
            'Executive ROI breakdown — your figures',
            '30-day automation roadmap',
            'Priority tooling recommendations'
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 mt-2 bg-emerald flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  const renderResults = () => (
    <div>
      <div className="mb-12">
        <div className="eyebrow mb-4">Report 06 / 06 — Leak Analysis</div>
        <h3 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-4">
          Your infrastructure exposure.
        </h3>
        <p className="text-navy/60 max-w-md">
          The quiet losses your operation absorbs, annualized.
        </p>
      </div>

      <div className="space-y-0 border-t border-navy/10">
        {/* Annual Labor Leak */}
        <div className="py-8 border-b border-navy/10 flex items-baseline justify-between gap-6 flex-wrap">
          <div>
            <div className="eyebrow mb-2">Annual Labor Leak</div>
            <div className="text-sm text-navy/60 max-w-sm">
              Cost of {formData.weeklyHours}h/week in manual operations, valued at $50/hr.
            </div>
          </div>
          <div className="font-display text-4xl md:text-5xl text-navy">
            {formatCurrency(metrics.annualLaborLeak)}
          </div>
        </div>

        {/* Revenue at Risk */}
        <div className="py-8 border-b border-navy/10 flex items-baseline justify-between gap-6 flex-wrap">
          <div>
            <div className="eyebrow mb-2">Revenue at Risk</div>
            <div className="text-sm text-navy/60 max-w-sm">
              Pipeline attrition attributable to response latency.
            </div>
          </div>
          <div className="font-display text-4xl md:text-5xl text-navy">
            {formatCurrency(metrics.annualRevenueLeak)}
          </div>
        </div>

        {/* Efficiency Gain */}
        <div className="py-8 border-b border-navy/10 flex items-baseline justify-between gap-6 flex-wrap bg-emerald/5 -mx-6 md:-mx-10 px-6 md:px-10">
          <div>
            <div className="text-[0.7rem] uppercase tracking-institutional font-medium text-emerald mb-2">
              Recoverable via Pillar &amp; Pax
            </div>
            <div className="text-sm text-navy/70 max-w-sm">
              70% of labor cost reclaimed through systems architecture.
            </div>
          </div>
          <div className="font-display text-4xl md:text-5xl text-emerald">
            {formatCurrency(metrics.efficiencyGain)}
          </div>
        </div>

        {/* Total */}
        <div className="py-10 flex items-baseline justify-between gap-6 flex-wrap">
          <div className="eyebrow">Total Annual Exposure</div>
          <div className="font-display text-5xl md:text-6xl text-navy">
            {formatCurrency(metrics.totalAnnualLoss)}
          </div>
        </div>
      </div>

      {/* Secure Your Infrastructure — high-contrast emerald CTA */}
      <button onClick={openCalendly} className="btn-emerald w-full mt-6">
        Secure Your Infrastructure
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M0 5H15M15 5L11 1M15 5L11 9" />
        </svg>
      </button>

      <button
        onClick={handleSubmit}
        disabled={isSubmitting || !formData.name || !formData.email}
        className="w-full mt-3 py-4 text-[0.72rem] uppercase tracking-institutional font-medium text-navy/70 hover:text-navy border border-navy/15 hover:border-navy/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Generating Report...' : 'Email the Full Report'}
      </button>
    </div>
  )

  const renderSuccess = () => (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-14 h-14 border border-emerald mb-8">
        <svg className="w-6 h-6 text-emerald" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="square" strokeLinejoin="miter" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="eyebrow mb-3">Transmission Complete</div>
      <h3 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-6">
        Report dispatched{formData.name ? `, ${formData.name.split(' ')[0]}` : ''}.
      </h3>
      <p className="text-navy/60 max-w-sm mx-auto mb-10">
        Your full leak analysis and 30-day roadmap are on their way to{' '}
        <span className="text-navy font-medium">{formData.email}</span>.
      </p>

      <button onClick={openCalendly} className="btn-emerald">
        Secure Your Infrastructure
      </button>
    </div>
  )

  // -----------------------------
  // Shell
  // -----------------------------
  return (
    <div
      className={`border border-navy/15 bg-cream ${
        compact ? 'p-6 md:p-10' : 'p-8 md:p-14 lg:p-16'
      }`}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-navy/10 pb-6 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-emerald" />
          <span className="eyebrow">Enterprise Efficiency Calculator</span>
        </div>
        {currentStep < 5 && !isSubmitted && (
          <div className="text-[0.65rem] uppercase tracking-institutional text-navy/50">
            {Math.round(progress)}%
          </div>
        )}
      </div>

      {/* Progress bar — hairline */}
      {currentStep < 5 && !isSubmitted && (
        <div className="mb-12 h-px bg-navy/10 relative">
          <div
            className="absolute left-0 top-0 h-px bg-emerald transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Body */}
      <div className="min-h-[360px]">
        {!isSubmitted && currentStep === 0 && renderRevenueStep()}
        {!isSubmitted && currentStep === 1 && renderHoursStep()}
        {!isSubmitted && currentStep === 2 && renderResponseTimeStep()}
        {!isSubmitted && currentStep === 3 && renderTeamSizeStep()}
        {!isSubmitted && currentStep === 4 && renderLeadCaptureStep()}
        {!isSubmitted && currentStep === 5 && renderResults()}
        {isSubmitted && renderSuccess()}
      </div>

      {/* Navigation */}
      {!isSubmitted && currentStep < 5 && (
        <div className="mt-14 pt-6 border-t border-navy/10 flex items-center justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="text-[0.72rem] uppercase tracking-institutional font-medium text-navy/60 hover:text-navy disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← Back
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep === 4 && (!formData.name || !formData.email)}
            className="btn-emerald disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {currentStep === 4 ? 'Calculate Exposure' : 'Continue'}
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M0 5H15M15 5L11 1M15 5L11 9" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
