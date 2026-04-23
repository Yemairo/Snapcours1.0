import { useState } from 'react'
import { useRouter } from 'next/router'
import Nav from '../components/Nav'
import { useToast } from '../components/Toast'

const DURATIONS = [10,15,20,30,45,60,90,120]
const DURATION_LABELS = { 10:'Snel overzicht',15:'Compact',20:'Populair',30:'Uitgebreid',45:'Diepgaand',60:'Volledig',90:'Intensief',120:'Maximaal' }

export default function Upload() {
  const router = useRouter()
  const toast = useToast()
  const [step, setStep] = useState(1)
  const [files, setFiles] = useState([])
  const [chapters, setChapters] = useState([
    { title:'Inleiding', from:1, to:12 },
    { title:'Hoofdstuk 2', from:13, to:28 },
    { title:'Hoofdstuk 3', from:29, to:40 },
  ])
  const [duration, setDuration] = useState(20)
  const [procStep, setProcStep] = useState(0)

  const PROC_STEPS = ['Snappack analyseren','Samenvatting genereren','Audio-uitleg maken','Quizvragen opstellen','AI-video renderen']

  function addFile() {
    const names = ['Wiskunde_H4_H6.pdf','Formuleblad.pdf','Aantekeningen.pdf']
    const sizes = ['2.4 MB','480 KB','1.1 MB']
    if (files.length >= names.length) { toast('Max bestanden bereikt'); return }
    setFiles(prev => [...prev, { name: names[prev.length], size: sizes[prev.length] }])
  }

  function goStep(n) {
    setStep(n)
    if (n === 4) startProcessing()
  }

  function startProcessing() {
    let i = 0
    const iv = setInterval(() => {
      i++
      setProcStep(i)
      if (i >= PROC_STEPS.length) {
        clearInterval(iv)
        setTimeout(() => { router.push('/course/wiskunde') }, 1200)
      }
    }, 900)
  }

  const si = ['Uploaden','Hoofdstukken','Cursusduur','Genereren']

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content" style={{ maxWidth:700 }}>

        <h1 style={{ fontFamily:'Fraunces,serif', fontSize:'2rem', fontWeight:800, marginBottom:6 }}>Nieuwe cursus maken</h1>
        <p style={{ color:'#6b5844', marginBottom:28 }}>Upload je studiemateriaal als snappack en kies je stijl.</p>

        {/* Step indicators */}
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:36 }}>
          {si.map((s,i) => {
            const n = i+1
            const done = n < step, active = n === step
            return (
              <div key={i} style={{ display:'contents' }}>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                  <div style={{
                    width:36, height:36, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                    fontWeight:800, fontSize:'0.85rem',
                    background: done ? '#34d399' : active ? '#f97316' : '#f0e4d4',
                    color: done || active ? 'white' : '#a8957f',
                    boxShadow: active ? '0 0 0 4px rgba(249,115,22,0.2)' : 'none',
                  }}>{done ? '✓' : n}</div>
                  <span style={{ fontSize:'0.7rem', fontWeight:700, color: active ? '#f97316' : '#a8957f', whiteSpace:'nowrap' }}>{s}</span>
                </div>
                {i < si.length-1 && <div style={{ flex:1, height:2, borderRadius:2, background: n < step ? '#34d399' : '#f0e4d4', marginBottom:18 }} />}
              </div>
            )
          })}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.3rem', fontWeight:700, marginBottom:20 }}>Stap 1 — Upload je snappack</h3>
            <div onClick={addFile} style={{
              border:'2.5px dashed #e8d5bf', borderRadius:20, padding:'48px 32px', textAlign:'center',
              background:'white', cursor:'pointer', marginBottom:20, transition:'all 0.2s',
            }} onMouseEnter={e => { e.currentTarget.style.borderColor='#f97316'; e.currentTarget.style.background='#fff7ed' }}
               onMouseLeave={e => { e.currentTarget.style.borderColor='#e8d5bf'; e.currentTarget.style.background='white' }}>
              <div style={{ fontSize:'3rem', marginBottom:12 }}>📎</div>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.2rem', fontWeight:700, marginBottom:6 }}>Sleep je bestanden hierheen</div>
              <div style={{ color:'#a8957f', fontSize:'0.88rem', marginBottom:20 }}>PDF, Word of afbeeldingen · Max 50 MB</div>
              <button className="btn-orange" style={{ pointerEvents:'none' }}>Bestanden kiezen</button>
            </div>

            {files.length > 0 && (
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:24 }}>
                {files.map((f,i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', background:'white', border:'1.5px solid #f0e4d4', borderRadius:12 }}>
                    <span style={{ fontSize:'1.4rem' }}>📄</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:2 }}>{f.name}</div>
                      <div style={{ fontSize:'0.75rem', color:'#a8957f' }}>{f.size}</div>
                    </div>
                    <button onClick={() => setFiles(prev => prev.filter((_,j) => j!==i))} style={{ background:'none', border:'none', color:'#a8957f', fontSize:'1.1rem', padding:4, borderRadius:6, cursor:'pointer' }}>✕</button>
                  </div>
                ))}
              </div>
            )}

            {files.length > 0 && (
              <button className="btn-orange" onClick={() => goStep(2)}>Volgende stap →</button>
            )}
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Stap 2 — Hoofdstukken instellen</h3>
            <p style={{ color:'#6b5844', marginBottom:20, fontSize:'0.9rem' }}>Je hebt meer dan 6 bladzijden geüpload. Geef aan welke pagina's bij welk hoofdstuk horen.</p>

            <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:20 }}>
              {chapters.map((ch,i) => (
                <div key={i} className="card" style={{ padding:16 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                    <div style={{ width:28, height:28, borderRadius:'50%', background:'#fff7ed', color:'#f97316', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.8rem', flexShrink:0 }}>H{i+1}</div>
                    <input value={ch.title} onChange={e => setChapters(prev => prev.map((c,j) => j===i ? {...c,title:e.target.value} : c))}
                      style={{ flex:1, border:'1.5px solid #f0e4d4', borderRadius:8, padding:'7px 12px', fontFamily:'Nunito,sans-serif', fontSize:'0.9rem', outline:'none' }}
                      placeholder="Naam hoofdstuk..." />
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:'0.85rem', color:'#6b5844' }}>
                    <span>Bladzijden</span>
                    <input type="number" value={ch.from} onChange={e => setChapters(prev => prev.map((c,j) => j===i ? {...c,from:+e.target.value} : c))}
                      style={{ width:60, border:'1.5px solid #f0e4d4', borderRadius:8, padding:'6px 10px', fontFamily:'Nunito,sans-serif', fontSize:'0.88rem', outline:'none', textAlign:'center' }} />
                    <span>t/m</span>
                    <input type="number" value={ch.to} onChange={e => setChapters(prev => prev.map((c,j) => j===i ? {...c,to:+e.target.value} : c))}
                      style={{ width:60, border:'1.5px solid #f0e4d4', borderRadius:8, padding:'6px 10px', fontFamily:'Nunito,sans-serif', fontSize:'0.88rem', outline:'none', textAlign:'center' }} />
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-ghost" style={{ marginBottom:24 }} onClick={() => { setChapters(prev => [...prev, { title:`Hoofdstuk ${prev.length+1}`, from:0, to:0 }]); toast('Hoofdstuk toegevoegd ✓') }}>+ Hoofdstuk toevoegen</button>

            <div style={{ display:'flex', gap:12 }}>
              <button className="btn-outline" onClick={() => goStep(1)}>← Terug</button>
              <button className="btn-orange" onClick={() => goStep(3)}>Volgende stap →</button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.3rem', fontWeight:700, marginBottom:8 }}>Stap 3 — Kies de cursusduur</h3>
            <p style={{ color:'#6b5844', marginBottom:20, fontSize:'0.9rem' }}>Hoe lang wil je dat de volledige cursus duurt?</p>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:28 }}>
              {DURATIONS.map(d => (
                <button key={d} onClick={() => setDuration(d)} style={{
                  padding:'16px 8px', borderRadius:12, textAlign:'center',
                  border:`2px solid ${duration===d ? '#f97316' : '#f0e4d4'}`,
                  background: duration===d ? '#fff7ed' : 'white',
                  fontFamily:'Nunito,sans-serif', fontWeight:800, fontSize:'0.95rem',
                  color: duration===d ? '#f97316' : '#6b5844', cursor:'pointer', transition:'all 0.2s'
                }}>
                  {d} min
                  <span style={{ display:'block', fontSize:'0.7rem', fontWeight:600, color: duration===d ? '#f97316' : '#a8957f', marginTop:2 }}>
                    {DURATION_LABELS[d]}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ display:'flex', gap:12 }}>
              <button className="btn-outline" onClick={() => goStep(2)}>← Terug</button>
              <button className="btn-orange" onClick={() => goStep(4)}>Cursus genereren 🚀</button>
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div style={{ textAlign:'center', padding:'40px 20px' }}>
            {procStep < PROC_STEPS.length ? (
              <>
                <div style={{ width:80, height:80, borderRadius:'50%', border:'5px solid #fed7aa', borderTopColor:'#f97316', animation:'spin 1s linear infinite', margin:'0 auto 24px' }} />
                <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.4rem', fontWeight:800, marginBottom:8 }}>Jouw cursus wordt gebouwd...</h3>
                <p style={{ color:'#6b5844', fontSize:'0.9rem', marginBottom:28 }}>Dit duurt gemiddeld 20–40 seconden</p>
              </>
            ) : (
              <>
                <div style={{ fontSize:'4rem', marginBottom:16 }}>🎉</div>
                <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.4rem', fontWeight:800, marginBottom:8 }}>Je cursus is klaar!</h3>
                <p style={{ color:'#6b5844', fontSize:'0.9rem', marginBottom:28 }}>Jouw snappack is omgezet naar een complete cursus.</p>
              </>
            )}
            <div style={{ display:'flex', flexDirection:'column', gap:10, maxWidth:320, margin:'0 auto' }}>
              {PROC_STEPS.map((s,i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap:10, padding:'10px 16px',
                  borderRadius:12, fontSize:'0.88rem', fontWeight:600, transition:'all 0.3s',
                  background: i < procStep ? '#ecfdf5' : i === procStep ? '#fff7ed' : 'white',
                  border: `1.5px solid ${i < procStep ? '#a7f3d0' : i === procStep ? '#fed7aa' : '#f0e4d4'}`,
                  color: i < procStep ? '#059669' : i === procStep ? '#f97316' : '#a8957f',
                }}>
                  {i < procStep ? '✅' : i === procStep ? '⏳' : '○'} {s}
                </div>
              ))}
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

      </div>
    </div>
  )
}
