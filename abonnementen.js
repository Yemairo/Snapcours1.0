// abonnementen.js
import Nav from '../components/Nav'
import { useToast } from '../components/Toast'

const PLANS = [
  { name:'Snap Basis', period:'Gratis · Altijd', price:'€0', snaps:20, max:null, features:[{y:true,t:'20 snappacks'},{y:false,t:'Stapelen niet op'},{y:false,t:'Geen marketplace'},{y:true,t:'Alle 4 onderdelen'},{y:true,t:'10–30 min cursus'}] },
  { name:'Snap Start', period:'Per maand', price:'€6,99', sub:'/mnd', snaps:50, max:100, features:[{y:true,t:'50 snappacks/mnd'},{y:true,t:'Opstapeling tot 100'},{y:false,t:'Geen marketplace'},{y:true,t:'Alle onderdelen'},{y:true,t:'Alle cursusduren'}] },
  { name:'Snap Plus', period:'Per 3 maanden', price:'€5,99', sub:'/mnd', snaps:60, max:150, features:[{y:true,t:'60 snappacks/mnd'},{y:true,t:'Opstapeling tot 150'},{y:true,t:'Marketplace kopen'},{y:true,t:'Cursussen online'},{y:true,t:'Alle cursusduren'}] },
  { name:'Snap Pro', period:'Per half jaar', price:'€4,99', sub:'/mnd', snaps:80, max:240, featured:true, features:[{y:true,t:'80 snappacks/mnd'},{y:true,t:'Opstapeling tot 240'},{y:true,t:'Cursussen verkopen'},{y:true,t:'Reviews ontvangen'},{y:true,t:'Prioriteit support'}] },
  { name:'Snap Elite', period:'Per jaar', price:'€3,99', sub:'/mnd', snaps:100, max:400, features:[{y:true,t:'100 snappacks/mnd'},{y:true,t:'Opstapeling tot 400'},{y:true,t:'Alles van Pro'},{y:true,t:'Elite badge'},{y:true,t:'Vroege toegang'}] },
]

export default function Abonnementen() {
  const toast = useToast()
  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content">
        <h2 style={{ fontFamily:'Fraunces,serif', fontSize:'1.8rem', fontWeight:800, marginBottom:6 }}>Abonnementen 💎</h2>
        <p style={{ color:'#6b5844', marginBottom:36 }}>Kies het plan dat bij jou past. Snappacks stapelen op — nooit verspild.</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16 }}>
          {PLANS.map(p => (
            <div key={p.name} style={{
              background:'white', border:`2px solid ${p.featured ? '#f97316' : '#f0e4d4'}`,
              borderRadius:20, padding:'28px 22px', position:'relative', transition:'all 0.3s',
              background: p.featured ? 'linear-gradient(145deg,#fff7ed,white)' : 'white',
            }}>
              {p.featured && <div style={{ position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)', background:'#f97316', color:'white', padding:'4px 16px', borderRadius:50, fontSize:'0.72rem', fontWeight:800, whiteSpace:'nowrap' }}>⭐ POPULAIRST</div>}
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.2rem', fontWeight:800, marginBottom:2 }}>{p.name}</div>
              <div style={{ fontSize:'0.78rem', color:'#a8957f', marginBottom:14 }}>{p.period}</div>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'2rem', fontWeight:800, color:'#f97316', marginBottom:2 }}>
                {p.price}<span style={{ fontSize:'0.85rem', fontWeight:600, color:'#a8957f' }}>{p.sub}</span>
              </div>
              <div style={{ height:1, background:'#f0e4d4', margin:'14px 0' }} />
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8, marginBottom:22 }}>
                {p.features.map((f,i) => (
                  <li key={i} style={{ display:'flex', gap:8, alignItems:'center', fontSize:'0.85rem', color: f.y ? '#1c1410' : '#a8957f' }}>
                    <span>{f.y ? '✅' : '❌'}</span> {f.t}
                  </li>
                ))}
              </ul>
              <button onClick={() => toast(`${p.name} gekozen ✓`)} style={{
                width:'100%', padding:11, borderRadius:50,
                border: p.featured ? 'none' : '2px solid #f0e4d4',
                background: p.featured ? 'linear-gradient(135deg,#f97316,#ea580c)' : 'transparent',
                color: p.featured ? 'white' : '#1c1410',
                fontFamily:'Nunito,sans-serif', fontWeight:800, fontSize:'0.88rem', cursor:'pointer', transition:'all 0.2s',
                boxShadow: p.featured ? '0 4px 16px rgba(249,115,22,0.3)' : 'none'
              }}>
                {p.price === '€0' ? 'Huidig plan' : `Kies ${p.name.split(' ')[1]}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
