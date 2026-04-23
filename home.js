import { useRouter } from 'next/router'
import Nav from '../components/Nav'
import { useLang } from '../lib/i18n'
import { COURSES } from '../lib/courses'

export default function Home() {
  const router = useRouter()
  const { t } = useLang()
  const myCourses = Object.values(COURSES)

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content">

        {/* Hero */}
        <div style={{
          background: 'linear-gradient(135deg,#fff7ed,#fef3e8)',
          border: '1.5px solid #f0e4d4', borderRadius: 28,
          padding: '40px 44px', marginBottom: 28,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position:'absolute', right:44, bottom:-10, fontSize:'6rem', opacity:0.12, pointerEvents:'none' }}>📚</div>
          <h1 style={{ fontFamily:'Fraunces,serif', fontSize:'clamp(1.7rem,3.5vw,2.5rem)', fontWeight:800, lineHeight:1.15, marginBottom:12 }}>
            {t.welcomeBack},<br /><em style={{ fontStyle:'italic', color:'#f97316' }}>Noor!</em> 👋
          </h1>
          <p style={{ color:'#6b5844', maxWidth:420, marginBottom:28, fontSize:'1rem' }}>{t.heroSub}</p>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
            <button className="btn-orange" onClick={() => router.push('/upload')}>{t.newCourse}</button>
            <button className="btn-outline" onClick={() => router.push('/marketplace')}>{t.marketplace}</button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:16, flexWrap:'wrap', marginBottom:28 }}>
          {[
            { num:'164', lbl:`📦 ${t.snappacks}` },
            { num:'7',   lbl:`📚 ${t.coursesTotal}` },
            { num:'3',   lbl:`🔥 ${t.activeBusy}` },
            { num:'4.8★',lbl:`⭐ ${t.myRating}` },
          ].map((s,i) => (
            <div key={i} className="card" style={{ flex:1, minWidth:140, padding:'18px 22px' }}>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'2rem', fontWeight:700, color:'#f97316', lineHeight:1, marginBottom:4 }}>{s.num}</div>
              <div style={{ fontSize:'0.8rem', color:'#a8957f', fontWeight:600 }}>{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Courses */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <h2 style={{ fontFamily:'Fraunces,serif', fontSize:'1.4rem', fontWeight:700 }}>{t.continueLearning}</h2>
          <button className="btn-ghost">{t.seeAll}</button>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:16 }}>
          {myCourses.map(c => (
            <CourseCard key={c.id} course={c} t={t} onClick={() => router.push(`/course/${c.id}`)} />
          ))}
        </div>

      </div>
    </div>
  )
}

function CourseCard({ course, t, onClick }) {
  const done = course.progress === 100
  return (
    <div className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={onClick}>
      <div style={{ height:120, background:course.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.8rem', position:'relative' }}>
        {course.icon}
        <span style={{ position:'absolute', top:10, left:10, background:'rgba(255,255,255,0.85)', backdropFilter:'blur(6px)', borderRadius:50, padding:'3px 10px', fontSize:'0.7rem', fontWeight:700 }}>
          {course.subject}
        </span>
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:4, background:'rgba(255,255,255,0.3)' }}>
          <div style={{ height:'100%', width:`${course.progress}%`, background: done ? '#34d399' : '#f97316', borderRadius:4 }} />
        </div>
      </div>
      <div style={{ padding:16 }}>
        <div style={{ fontFamily:'Fraunces,serif', fontWeight:700, fontSize:'1rem', marginBottom:4 }}>{course.title}</div>
        <div style={{ fontSize:'0.78rem', color:'#a8957f', marginBottom:10 }}>
          {course.duration} min · {done ? t.completed : `${course.progress}% ${t.progress.toLowerCase()}`}
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ display:'flex', gap:4 }}>
            {[t.audio, t.summary, t.quiz, t.video].map(tag => (
              <span key={tag} style={{ padding:'2px 6px', borderRadius:50, fontSize:'0.65rem', background:'#fff7ed', color:'#ea580c' }}>
                {tag.split(' ')[0]}
              </span>
            ))}
          </div>
          <span style={{ color: done ? '#34d399' : '#f97316', fontWeight:700, fontSize:'0.82rem' }}>
            {done ? t.redo : t.continue}
          </span>
        </div>
      </div>
    </div>
  )
}
