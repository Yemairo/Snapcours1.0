import { useRouter } from 'next/router'
import Nav from '../components/Nav'
import { useToast } from '../components/Toast'

const MY_COURSES = [
  { icon:'🧮', title:'Differentiëren H4–H6', status:'live', sales:28, rating:4.9 },
  { icon:'⚛️', title:'Elektriciteitsleer', status:'live', sales:13, rating:4.7 },
  { icon:'📐', title:'Meetkunde Basis', status:'review', sales:0, rating:null },
  { icon:'📊', title:'Statistiek H1–H3', status:'offline', sales:6, rating:4.2 },
]

const REVIEWS = [
  { author:'Jayden_M', course:'Differentiëren H4–H6', rating:5, text:'Super duidelijke cursus! De audio-uitleg was heel helder en de quizvragen waren precies wat ik nodig had voor mijn toets.' },
  { author:'Lisa_VD', course:'Elektriciteitsleer', rating:5, text:'Eindelijk begrijp ik Ohm\'s wet! De AI-video was erg handig, lekker kort maar toch volledig.' },
  { author:'Sem_P', course:'Differentiëren H4–H6', rating:4, text:'Goede samenvatting, alleen de kettingregel had iets uitgebreider gemogen. Maar verder heel waardevol!' },
]

const BAR_DATA = [
  { lbl:'Feb', h:20 }, { lbl:'Mrt', h:35 }, { lbl:'Apr', h:28 },
  { lbl:'Mei', h:50 }, { lbl:'Jun', h:42 }, { lbl:'Jul', h:60 },
]

export default function Verkoper() {
  const router = useRouter()
  const toast = useToast()

  function statusBadge(s) {
    const map = {
      live:   { bg:'#ecfdf5', color:'#059669', border:'#a7f3d0', label:'● Live' },
      review: { bg:'#fefce8', color:'#92400e', border:'#fde68a', label:'⏳ Review' },
      offline:{ bg:'#fff1f2', color:'#9f1239', border:'#fecdd3', label:'○ Offline' },
    }
    const s2 = map[s]
    return (
      <span style={{ display:'inline-flex', alignItems:'center', gap:4, padding:'3px 10px', borderRadius:50, fontSize:'0.72rem', fontWeight:700, background:s2.bg, color:s2.color, border:`1px solid ${s2.border}` }}>
        {s2.label}
      </span>
    )
  }

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content" style={{ maxWidth:1000 }}>

        {/* Header */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:24, flexWrap:'wrap', gap:16 }}>
          <div>
            <h2 style={{ fontFamily:'Fraunces,serif', fontSize:'1.8rem', fontWeight:800, marginBottom:4 }}>📊 Mijn verkopen</h2>
            <p style={{ color:'#6b5844' }}>Beheer je cursussen, bekijk reviews en volg je verdiensten</p>
          </div>
          <button className="btn-orange" onClick={() => router.push('/upload')}>➕ Nieuwe cursus</button>
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:14, marginBottom:24 }}>
          {[
            { icon:'📚', num:'3', lbl:'Cursussen online' },
            { icon:'🛒', num:'47', lbl:'Totale verkopen' },
            { icon:'⭐', num:'4.8', lbl:'Gemiddelde rating' },
            { icon:'👁️', num:'312', lbl:'Profielweergaven' },
          ].map((s,i) => (
            <div key={i} className="card" style={{ padding:20 }}>
              <div style={{ fontSize:'1.4rem', marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.8rem', fontWeight:800, color:'#f97316', lineHeight:1 }}>{s.num}</div>
              <div style={{ fontSize:'0.78rem', color:'#a8957f', fontWeight:600, marginTop:3 }}>{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Earnings bar */}
        <div style={{ background:'linear-gradient(135deg,#f97316,#ea580c)', borderRadius:20, padding:24, color:'white', marginBottom:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
          <div>
            <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1rem', fontWeight:700, opacity:0.85, marginBottom:4 }}>Totaal verdiend (snappacks)</h3>
            <div style={{ fontFamily:'Fraunces,serif', fontSize:'2.8rem', fontWeight:800, lineHeight:1 }}>312 📦</div>
            <div style={{ fontSize:'0.82rem', opacity:0.75, marginTop:4 }}>Max opstapeling: 240 · Overschot afgekapt</div>
          </div>
          <div style={{ display:'flex', gap:6, alignItems:'flex-end', height:60 }}>
            {BAR_DATA.map((b,i) => (
              <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <div style={{ width:20, height:b.h, background:'rgba(255,255,255,0.3)', borderRadius:'4px 4px 0 0' }} />
                <span style={{ fontSize:'0.6rem', opacity:0.75 }}>{b.lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My courses table */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.2rem', fontWeight:700 }}>Mijn cursussen</h3>
          <button className="btn-outline" style={{ fontSize:'0.82rem', padding:'8px 16px' }} onClick={() => router.push('/upload')}>+ Toevoegen</button>
        </div>

        <div style={{ background:'white', border:'1.5px solid #f0e4d4', borderRadius:20, overflow:'hidden', marginBottom:24 }}>
          {/* Header row */}
          <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap:12, padding:'12px 20px', background:'#fef3e8', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:1, color:'#a8957f' }}>
            <div>Cursus</div><div>Status</div><div>Verkopen</div><div>Rating</div><div>Acties</div>
          </div>
          {MY_COURSES.map((c,i) => (
            <div key={i} style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap:12, padding:'14px 20px', alignItems:'center', borderBottom: i<MY_COURSES.length-1 ? '1px solid #f0e4d4' : 'none', fontSize:'0.88rem', transition:'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background='#fff7ed'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}>
              <div style={{ fontWeight:700 }}>{c.icon} {c.title}</div>
              <div>{statusBadge(c.status)}</div>
              <div style={{ fontWeight:700, color:'#f97316' }}>{c.sales > 0 ? `${c.sales} 🛒` : '—'}</div>
              <div style={{ color:'#f59e0b' }}>{c.rating ? `${'★'.repeat(Math.floor(c.rating))} ${c.rating}` : <span style={{ color:'#a8957f' }}>—</span>}</div>
              <div style={{ display:'flex', gap:6 }}>
                <button onClick={() => toast('Cursus bewerken...')} style={{ padding:'4px 10px', borderRadius:50, border:'1px solid #f0e4d4', background:'white', fontFamily:'Nunito,sans-serif', fontSize:'0.72rem', fontWeight:700, cursor:'pointer', color:'#6b5844' }}>✏️ Bewerk</button>
                <button onClick={() => toast(c.status==='offline' ? 'Cursus live ✓' : 'Cursus gepauzeerd')} style={{ padding:'4px 10px', borderRadius:50, border:'1px solid #f0e4d4', background:'white', fontFamily:'Nunito,sans-serif', fontSize:'0.72rem', fontWeight:700, cursor:'pointer', color:'#6b5844' }}>
                  {c.status==='offline' ? '▶ Live' : '⏸'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reviews */}
        <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.2rem', fontWeight:700, marginBottom:14 }}>Recente reviews</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:24 }}>
          {REVIEWS.map((r,i) => (
            <div key={i} style={{ background:'white', border:'1.5px solid #f0e4d4', borderRadius:14, padding:'16px 20px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4, flexWrap:'wrap', gap:8 }}>
                <span style={{ fontWeight:700, fontSize:'0.88rem' }}>{r.author}</span>
                <span style={{ color:'#f59e0b', fontSize:'0.85rem' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</span>
              </div>
              <div style={{ fontSize:'0.75rem', color:'#a8957f', marginBottom:8 }}>{r.course}</div>
              <div style={{ fontSize:'0.88rem', color:'#6b5844', lineHeight:1.6 }}>{r.text}</div>
            </div>
          ))}
        </div>

        {/* Fraud notice */}
        <div style={{ background:'#fff1f2', border:'1.5px solid #fecdd3', borderRadius:20, padding:'20px 24px' }}>
          <h3 style={{ fontFamily:'Fraunces,serif', fontWeight:700, marginBottom:8, color:'#9f1239' }}>🛡️ Fraudebeleid</h3>
          <p style={{ fontSize:'0.87rem', color:'#be185d', lineHeight:1.6 }}>
            Kopers kunnen een melding maken als een cursus niet klopt. Bij bewezen fraude wordt de koper terugbetaald en riskeer je een waarschuwing, schorsing of permanente ban. Zorg altijd dat jouw cursus overeenkomt met de preview die kopers zien.
          </p>
        </div>

      </div>
    </div>
  )
}
