import { useState } from 'react'
import { useRouter } from 'next/router'
import Nav from '../components/Nav'
import { useToast } from '../components/Toast'
import { COURSES } from '../lib/courses'

const MARKET_COURSES = [
  { ...COURSES.wiskunde, seller:'Noor_S', plan:'Snap Pro', rating:4.9, buyers:142, price:8 },
  { ...COURSES.biologie, seller:'Jayden_M', plan:'Snap Elite', rating:4.7, buyers:89, price:6 },
  { ...COURSES.geschiedenis, seller:'Lisa_VD', plan:'Snap Pro', rating:5.0, buyers:211, price:12 },
  { ...COURSES.economie, seller:'Thijs_B', plan:'Snap Elite', rating:4.6, buyers:67, price:5 },
]

const FILTERS = ['Alle vakken','Wiskunde','Biologie','Geschiedenis','Economie']

export default function Marketplace() {
  const router = useRouter()
  const toast = useToast()
  const [filter, setFilter] = useState('Alle vakken')
  const [preview, setPreview] = useState(null)

  const shown = filter === 'Alle vakken' ? MARKET_COURSES : MARKET_COURSES.filter(c => c.subject === filter)

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content">

        <h2 style={{ fontFamily:'Fraunces,serif', fontSize:'1.8rem', fontWeight:800, marginBottom:6 }}>Marketplace 🛒</h2>
        <p style={{ color:'#6b5844', marginBottom:24 }}>Cursussen van medestudenten — koop met snappacks, verkoop je eigen werk</p>

        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:28 }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding:'7px 16px', borderRadius:50,
              border:`1.5px solid ${filter===f ? '#f97316' : '#f0e4d4'}`,
              background: filter===f ? '#fff7ed' : 'white',
              color: filter===f ? '#f97316' : '#6b5844',
              fontFamily:'Nunito,sans-serif', fontWeight:700, fontSize:'0.82rem', cursor:'pointer', transition:'all 0.2s'
            }}>{f}</button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:16 }}>
          {shown.map(c => (
            <div key={c.id} className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => router.push(`/course/${c.id}`)}>
              <div style={{ height:110, background:c.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.4rem', position:'relative' }}>
                {c.icon}
                <span style={{ position:'absolute', top:8, left:8, background:'rgba(255,255,255,0.85)', backdropFilter:'blur(4px)', padding:'2px 9px', borderRadius:50, fontSize:'0.68rem', fontWeight:700 }}>{c.subject}</span>
                <span onClick={e => { e.stopPropagation(); setPreview(c) }} style={{ position:'absolute', top:8, right:8, background:'#ecfdf5', color:'#059669', border:'1px solid #a7f3d0', padding:'2px 9px', borderRadius:50, fontSize:'0.65rem', fontWeight:700, cursor:'pointer' }}>
                  👁️ Preview
                </span>
              </div>
              <div style={{ padding:14 }}>
                <div style={{ fontFamily:'Fraunces,serif', fontSize:'0.95rem', fontWeight:700, marginBottom:4 }}>{c.title}</div>
                <div style={{ fontSize:'0.75rem', color:'#a8957f', marginBottom:10 }}>
                  door <strong>{c.seller}</strong> · <span style={{ color:'#f97316', fontWeight:700 }}>{c.plan}</span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10, fontSize:'0.78rem', color:'#a8957f' }}>
                  <span>{'★'.repeat(Math.floor(c.rating))}{'☆'.repeat(5-Math.floor(c.rating))} {c.rating} ({c.buyers})</span>
                  <span style={{ fontFamily:'Fraunces,serif', fontWeight:800, color:'#f97316', fontSize:'0.95rem' }}>📦 {c.price}</span>
                </div>
                <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginBottom:12 }}>
                  {['🎧','📄','❓','🎬'].map(t => <span key={t} style={{ padding:'2px 8px', borderRadius:50, fontSize:'0.66rem', fontWeight:700, background:'#fef3e8', color:'#6b5844', border:'1px solid #f0e4d4' }}>{t}</span>)}
                </div>
                <button onClick={e => { e.stopPropagation(); toast(`Cursus gekocht! −${c.price} 📦`) }} style={{
                  width:'100%', padding:9, borderRadius:50,
                  background:'linear-gradient(135deg,#f97316,#ea580c)', border:'none', color:'white',
                  fontFamily:'Nunito,sans-serif', fontWeight:800, fontSize:'0.85rem', cursor:'pointer', transition:'all 0.2s'
                }}>Kopen · {c.price} snappacks</button>
              </div>
            </div>
          ))}
        </div>

        {/* Preview Modal */}
        {preview && (
          <div onClick={() => setPreview(null)} style={{
            position:'fixed', inset:0, zIndex:500, background:'rgba(28,20,16,0.5)',
            backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', padding:20
          }}>
            <div onClick={e => e.stopPropagation()} style={{
              background:'white', borderRadius:28, width:'100%', maxWidth:600,
              maxHeight:'90vh', overflowY:'auto', boxShadow:'0 24px 80px rgba(0,0,0,0.2)',
              animation:'popIn 0.35s cubic-bezier(.34,1.56,.64,1) both'
            }}>
              <div style={{ padding:'28px 28px 0', display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div>
                  <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.3rem', fontWeight:800, marginBottom:4 }}>{preview.icon} {preview.title}</div>
                  <div style={{ fontSize:'0.82rem', color:'#a8957f' }}>door {preview.seller} · {preview.price} snappacks</div>
                </div>
                <button onClick={() => setPreview(null)} style={{ width:36, height:36, borderRadius:'50%', border:'none', background:'#fef3e8', fontSize:'1rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
              </div>

              <div style={{ padding:'20px 28px' }}>
                <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'#ecfdf5', border:'1px solid #a7f3d0', color:'#059669', padding:'5px 14px', borderRadius:50, fontSize:'0.75rem', fontWeight:700, marginBottom:20 }}>
                  👁️ Gratis preview — eerste 5 bladzijden
                </div>

                {preview.summary[0].points.slice(0,3).map((p, i) => (
                  <div key={i} style={{ background:'#fdf8f3', border:'1.5px solid #f0e4d4', borderRadius:12, padding:18, marginBottom:12, fontSize:'0.88rem', lineHeight:1.7 }}>
                    <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#f97316', textTransform:'uppercase', letterSpacing:1, marginBottom:8 }}>Bladzijde {i+1}</div>
                    <strong>{preview.summary[0].title}</strong>
                    <p style={{ marginTop:8, color:'#6b5844' }}>{p}</p>
                  </div>
                ))}

                <div style={{ position:'relative', overflow:'hidden', borderRadius:12, border:'1.5px solid #f0e4d4', marginBottom:12 }}>
                  <div style={{ filter:'blur(4px)', userSelect:'none', padding:18, fontSize:'0.88rem', color:'#6b5844', lineHeight:1.7 }}>
                    De rest van de cursus bevat uitgebreide uitleg over alle concepten, inclusief voorbeeldvragen en oefeningen die je direct kunt toepassen...
                  </div>
                  <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'rgba(255,247,237,0.8)', gap:8 }}>
                    <span style={{ fontSize:'1.5rem' }}>🔒</span>
                    <strong style={{ fontSize:'0.9rem' }}>Rest is afgeschermd</strong>
                    <span style={{ fontSize:'0.8rem', color:'#6b5844' }}>Koop de cursus om alles te zien</span>
                  </div>
                </div>
              </div>

              <div style={{ padding:'16px 28px 20px', borderTop:'1px solid #f0e4d4', background:'#fff7ed', borderRadius:'0 0 28px 28px', display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:800, fontSize:'0.95rem' }}>Volledige cursus kopen</div>
                  <div style={{ fontSize:'0.8rem', color:'#6b5844' }}>Audio · Samenvatting · Quiz · Video · {preview.duration} min</div>
                </div>
                <button onClick={() => { setPreview(null); toast(`Cursus gekocht! −${preview.price} 📦`) }} style={{
                  display:'inline-flex', alignItems:'center', gap:8, background:'linear-gradient(135deg,#f97316,#ea580c)',
                  color:'white', border:'none', padding:'12px 24px', borderRadius:50,
                  fontFamily:'Nunito,sans-serif', fontWeight:800, fontSize:'0.95rem', cursor:'pointer', boxShadow:'0 4px 16px rgba(249,115,22,0.3)'
                }}>Kopen · {preview.price} 📦</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
