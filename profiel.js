import { useRouter } from 'next/router'
import Nav from '../components/Nav'
import { useToast } from '../components/Toast'

export default function Profiel() {
  const router = useRouter()
  const toast = useToast()

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content" style={{ maxWidth:800 }}>

        {/* Banner */}
        <div style={{ background:'linear-gradient(135deg,#fff7ed,#fef3e8)', border:'1.5px solid #f0e4d4', borderRadius:28, padding:32, display:'flex', gap:24, alignItems:'center', marginBottom:24, flexWrap:'wrap' }}>
          <div style={{ width:72, height:72, borderRadius:'50%', background:'linear-gradient(135deg,#f97316,#fbbf24)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem', boxShadow:'0 4px 16px rgba(249,115,22,0.3)', flexShrink:0 }}>👤</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.6rem', fontWeight:800, marginBottom:4 }}>Noor Smits</div>
            <div style={{ color:'#a8957f', fontSize:'0.88rem', marginBottom:10 }}>noor.smits@school.nl</div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'#fff7ed', border:'1.5px solid #fed7aa', color:'#f97316', padding:'5px 14px', borderRadius:50, fontSize:'0.82rem', fontWeight:700 }}>
              ⚡ Snap Pro · geldig t/m okt. 2025
            </div>
          </div>
          <button className="btn-outline" onClick={() => router.push('/login')}>Uitloggen</button>
        </div>

        {/* Snappacks */}
        <div style={{ background:'white', border:'1.5px solid #f0e4d4', borderRadius:20, padding:24, marginBottom:20 }}>
          <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.1rem', fontWeight:700, marginBottom:16 }}>📦 Mijn snappacks</h3>
          <div style={{ fontFamily:'Fraunces,serif', fontSize:'3rem', fontWeight:800, color:'#f97316', lineHeight:1 }}>164</div>
          <div style={{ color:'#a8957f', fontSize:'0.85rem', marginTop:4, marginBottom:12 }}>beschikbaar · max 240</div>
          <div style={{ background:'#f0e4d4', borderRadius:50, height:10, overflow:'hidden', marginBottom:8 }}>
            <div style={{ height:'100%', width:'68%', background:'linear-gradient(90deg,#f97316,#fbbf24)', borderRadius:50 }} />
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#a8957f' }}>
            <span>164 / 240 (incl. opstapeling)</span>
            <span>+80 op 1 aug.</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:20 }}>
          {[{ n:'7', l:'📚 Cursussen' },{ n:'47', l:'🛒 Verkopen' },{ n:'312 📦', l:'💰 Verdiend' },{ n:'4.8★', l:'⭐ Rating' }].map((s,i) => (
            <div key={i} style={{ background:'white', border:'1.5px solid #f0e4d4', borderRadius:14, padding:'16px 20px', flex:1, minWidth:130 }}>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.6rem', fontWeight:800, color:'#f97316' }}>{s.n}</div>
              <div style={{ fontSize:'0.78rem', color:'#a8957f', fontWeight:600 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Activity */}
        <div style={{ background:'white', border:'1.5px solid #f0e4d4', borderRadius:20, padding:24 }}>
          <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.1rem', fontWeight:700, marginBottom:16 }}>Recente activiteit</h3>
          {[
            { icon:'✅', text:'Cursus Genetica DNA voltooid', time:'Vandaag, 14:22' },
            { icon:'🛒', text:'WO2 Samenvatting gekocht (−12 📦)', time:'Gisteren, 19:05' },
            { icon:'📦', text:'Snappack geüpload: Biologie H7.pdf', time:'2 dagen geleden' },
            { icon:'💰', text:'+80 snappacks bijgeschreven (Snap Pro)', time:'1 jul. 2025' },
          ].map((a,i,arr) => (
            <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start', padding:'12px 0', borderBottom: i<arr.length-1 ? '1px solid #f0e4d4' : 'none' }}>
              <span style={{ fontSize:'1.1rem' }}>{a.icon}</span>
              <div>
                <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{a.text}</div>
                <div style={{ fontSize:'0.75rem', color:'#a8957f' }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
