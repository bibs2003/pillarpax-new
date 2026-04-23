import { useCalendly } from './CalendlyContext'

export default function CalendlyModal() {
  const { isOpen, close, url } = useCalendly()

  if (!isOpen) return null

  return (
    <div
      className="pp-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a private consultation"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="pp-modal">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-navy/10">
          <div>
            <div className="eyebrow">Pillar &amp; Pax — Private Consultation</div>
            <div className="font-display text-lg mt-1">Select a time</div>
          </div>
          <button
            onClick={close}
            aria-label="Close consultation window"
            className="w-10 h-10 flex items-center justify-center border border-navy/15 hover:bg-navy hover:text-cream transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1L13 13M13 1L1 13" />
            </svg>
          </button>
        </div>

        {/* Iframe */}
        <iframe
          src={url}
          title="Pillar & Pax — Calendly"
          className="w-full"
          style={{ height: 'calc(100% - 72px)', border: 'none' }}
        />
      </div>
    </div>
  )
}
