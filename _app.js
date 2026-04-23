import '../styles/globals.css'
import { ToastProvider } from '../components/Toast'
import { LangProvider } from '../lib/i18n'

export default function App({ Component, pageProps }) {
  return (
    <LangProvider>
      <ToastProvider>
        <Component {...pageProps} />
      </ToastProvider>
    </LangProvider>
  )
}
