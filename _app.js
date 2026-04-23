import '../styles/globals.css'
import { CalendlyProvider } from '../components/CalendlyContext'
import CalendlyModal from '../components/CalendlyModal'

export default function App({ Component, pageProps }) {
  return (
    <CalendlyProvider>
      <Component {...pageProps} />
      <CalendlyModal />
    </CalendlyProvider>
  )
}
