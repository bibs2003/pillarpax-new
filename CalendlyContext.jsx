import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const CALENDLY_URL = 'https://calendly.com/pillar-pax/30min'

const CalendlyContext = createContext({
  open: () => {},
  close: () => {},
  isOpen: false,
  url: CALENDLY_URL
})

export function CalendlyProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  return (
    <CalendlyContext.Provider value={{ open, close, isOpen, url: CALENDLY_URL }}>
      {children}
    </CalendlyContext.Provider>
  )
}

export function useCalendly() {
  return useContext(CalendlyContext)
}
