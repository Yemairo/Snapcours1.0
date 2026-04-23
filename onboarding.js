import { useState } from 'react'
import { useRouter } from 'next/router'
import styles from '../styles/Onboarding.module.css'

const STEPS = [
  {
    emoji: '🎉',
    title: <>Welkom bij <em>Snapcours!</em></>,
    desc: 'Je account is aangemaakt. We stellen je snel in zodat de app perfect op jou is afgestemd. Duurt maar 1 minuutje!',
    type: 'intro',
  },
  {
    emoji: '🎓',
    title: <>Wat voor <em>opleiding</em> volg je?</>,
    desc: 'We passen de cursusinhoud aan op jouw niveau.',
    type: 'single',
    choices: [
      { icon: '🏫', label: 'Middelbare school', sub: 'VMBO, HAVO of VWO' },
      { icon: '🏗️', label: 'MBO', sub: 'Niveau 2, 3 of 4' },
      { icon: '🎓', label: 'HBO / Universiteit', sub: 'Bachelor of Master' },
    ],
  },
  {
    emoji: '📚',
    title: <>Wat zijn jouw <em>vakken?</em></>,
    desc: 'Selecteer de vakken die je het meest gebruikt.',
    type: 'multi',
    choices: [
      { icon: '🧮', label: 'Wiskunde' },
      { icon: '🧬', label: 'Biologie / NaSk' },
      { icon: '🏛️', label: 'Geschiedenis / Aardrijkskunde' },
      { icon: '💹', label: 'Economie / Bedrijfskunde' },
      { icon: '🔤', label: 'Talen (Engels, Duits, Frans)' },
    ],
  },
  {
    emoji: '⏱️',
    title: <>Hoe lang leer jij <em>het liefst?</em></>,
    desc: 'We zetten dit als standaard cursusduur in.',
    type: 'single',
    choices: [
      { icon: '⚡', label: 'Kort — 10–20 min', sub: 'Snel de kern pakken' },
      { icon: '🎯', label: 'Gemiddeld — 30–45 min', sub: 'Goed uitgewerkt' },
      { icon: '🔬', label: 'Lang — 60–120 min', sub: 'Alles tot in detail' },
    ],
  },
]

export default function Onboarding() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState({})

  const current = STEPS[step]

  function selectSingle(idx) {
    setSelected(prev => ({ ...prev, [step]: [idx] }))
  }

  function toggleMulti(idx) {
    const curr = selected[step] || []
    if (curr.includes(idx)) {
      setSelected(prev => ({ ...prev, [step]: curr.filter(i => i !== idx) }))
    } else {
      setSelected(prev => ({ ...prev, [step]: [...curr, idx] }))
    }
  }

  function next() {
    if (step < STEPS.length - 1) setStep(s => s + 1)
    else router.push('/home')
  }

  return (
    <div className={styles.bg}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <div className={styles.card}>
        {/* Dots */}
        <div className={styles.dots}>
          {STEPS.map((_, i) => (
            <div key={i} className={`${styles.dot} ${i === step ? styles.dotActive : i < step ? styles.dotDone : ''}`} />
          ))}
        </div>

        <div className={styles.emoji}>{current.emoji}</div>
        <h1 className={styles.title}>{current.title}</h1>
        <p className={styles.desc}>{current.desc}</p>

        {current.choices && (
          <div className={styles.choices}>
            {current.choices.map((c, i) => {
              const sel = (selected[step] || []).includes(i)
              return (
                <div
                  key={i}
                  className={`${styles.choice} ${sel ? styles.choiceSelected : ''}`}
                  onClick={() => current.type === 'single' ? selectSingle(i) : toggleMulti(i)}
                >
                  <span className={styles.choiceIcon}>{c.icon}</span>
                  <div>
                    <div className={styles.choiceLabel}>{c.label}</div>
                    {c.sub && <div className={styles.choiceSub}>{c.sub}</div>}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className={styles.nav}>
          <button className="btn-ghost" onClick={() => router.push('/home')}>Overslaan</button>
          <button className={styles.btnNext} onClick={next}>
            {step === STEPS.length - 1 ? 'Starten 🚀' : 'Volgende →'}
          </button>
        </div>
      </div>
    </div>
  )
}
