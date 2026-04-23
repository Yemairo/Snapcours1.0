import { useRouter } from 'next/router'
import { useLang } from '../lib/i18n'
import LangPicker from './LangPicker'

export default function Nav() {
  const router = useRouter()
  const { t } = useLang()

  function isActive(path) {
    return router.pathname === path || router.pathname.startsWith(path + '/')
  }

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => router.push('/home')}>
        Snap<span>cours</span>
      </div>

      <div className="nav-links">
        <button className={`nav-link ${isActive('/home') ? 'active' : ''}`} onClick={() => router.push('/home')}>{t.home}</button>
        <button className={`nav-link ${isActive('/upload') ? 'active' : ''}`} onClick={() => router.push('/upload')}>{t.new}</button>
        <button className={`nav-link ${isActive('/marketplace') ? 'active' : ''}`} onClick={() => router.push('/marketplace')}>{t.marketplace}</button>
        <button className={`nav-link ${isActive('/abonnementen') ? 'active' : ''}`} onClick={() => router.push('/abonnementen')}>{t.subscriptions}</button>
        <button className={`nav-link ${isActive('/verkoper') ? 'active' : ''}`} onClick={() => router.push('/verkoper')}>{t.mySales}</button>
      </div>

      <div className="nav-right">
        <LangPicker />
        <div className="snaps-pill">📦 <strong>164</strong></div>
        <button className="avatar-btn" onClick={() => router.push('/profiel')}>👤</button>
      </div>
    </nav>
  )
}
