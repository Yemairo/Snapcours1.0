import { useState } from 'react'
import { useLang, LANGUAGES } from '../lib/i18n'

export default function LangPicker() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const current = LANGUAGES.find(l => l.code === lang)

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 14px', borderRadius: 50,
          border: '1.5px solid #f0e4d4', background: 'white',
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.85rem',
          color: '#6b5844', cursor: 'pointer', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#f97316'; e.currentTarget.style.color = '#f97316' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0e4d4'; e.currentTarget.style.color = '#6b5844' }}
      >
        <span>{current?.flag}</span>
        <span>{current?.label}</span>
        <span style={{ fontSize: '0.65rem', opacity: 0.6 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 98 }} />

          {/* Dropdown */}
          <div style={{
            position: 'absolute', top: 'calc(100% + 8px)', right: 0,
            background: 'white', border: '1.5px solid #f0e4d4',
            borderRadius: 16, zIndex: 99, minWidth: 200,
            boxShadow: '0 8px 32px rgba(249,115,22,0.12)',
            overflow: 'hidden',
            animation: 'fadeDown 0.15s ease',
          }}>
            <div style={{ padding: '8px 12px 6px', fontSize: '0.7rem', fontWeight: 700, color: '#a8957f', textTransform: 'uppercase', letterSpacing: 1 }}>
              {t.language}
            </div>
            {LANGUAGES.map(l => (
              <div
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false) }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 16px', cursor: 'pointer', transition: 'background 0.15s',
                  background: l.code === lang ? '#fff7ed' : 'transparent',
                  color: l.code === lang ? '#f97316' : '#1c1410',
                  fontWeight: l.code === lang ? 700 : 500,
                  fontSize: '0.9rem',
                }}
                onMouseEnter={e => { if (l.code !== lang) e.currentTarget.style.background = '#fef3e8' }}
                onMouseLeave={e => { if (l.code !== lang) e.currentTarget.style.background = 'transparent' }}
              >
                <span style={{ fontSize: '1.1rem' }}>{l.flag}</span>
                <span>{l.label}</span>
                {l.code === lang && <span style={{ marginLeft: 'auto', fontSize: '0.8rem' }}>✓</span>}
              </div>
            ))}
          </div>
        </>
      )}

      <style>{`@keyframes fadeDown { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  )
}
