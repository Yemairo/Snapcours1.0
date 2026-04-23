import { useState } from 'react'
import { useRouter } from 'next/router'
import styles from '../styles/Login.module.css'

export default function Login() {
  const router = useRouter()
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('noor@school.nl')
  const [password, setPassword] = useState('wachtwoord123')
  const [name, setName] = useState('')

  function handleLogin(e) {
    e.preventDefault()
    router.push('/home')
  }

  function handleRegister(e) {
    e.preventDefault()
    router.push('/onboarding')
  }

  return (
    <div className={styles.bg}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <div className={styles.card}>
        <div className={styles.logo}>Snap<span>cours</span></div>
        <div className={styles.tagline}>Leer slimmer, niet harder 📚</div>

        <div className={styles.tabRow}>
          <button className={`${styles.tabBtn} ${tab === 'login' ? styles.active : ''}`} onClick={() => setTab('login')}>Inloggen</button>
          <button className={`${styles.tabBtn} ${tab === 'register' ? styles.active : ''}`} onClick={() => setTab('register')}>Registreren</button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <div className="field-group">
              <label className="field-label">E-mailadres</label>
              <input className="field-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jouw@email.nl" />
            </div>
            <div className="field-group">
              <label className="field-label">Wachtwoord</label>
              <input className="field-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <button className={styles.btnLogin} type="submit">Inloggen →</button>
            <div className={styles.divider}><span>of</span></div>
            <button className={styles.btnGoogle} type="button" onClick={handleLogin}>
              <span>🔵</span> Doorgaan met Google
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="field-group">
              <label className="field-label">Volledige naam</label>
              <input className="field-input" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Noor Smits" />
            </div>
            <div className="field-group">
              <label className="field-label">E-mailadres</label>
              <input className="field-input" type="email" placeholder="jouw@email.nl" />
            </div>
            <div className="field-group">
              <label className="field-label">Wachtwoord</label>
              <input className="field-input" type="password" placeholder="Minimaal 8 tekens" />
            </div>
            <button className={styles.btnLogin} type="submit">Account aanmaken →</button>
          </form>
        )}

        <p className={styles.switch}>
          {tab === 'login' ? (
            <>Geen account? <a onClick={() => setTab('register')}>Registreer je gratis</a></>
          ) : (
            <>Al een account? <a onClick={() => setTab('login')}>Inloggen</a></>
          )}
        </p>
      </div>
    </div>
  )
}
