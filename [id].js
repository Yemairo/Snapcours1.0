import { useState } from 'react'
import { useRouter } from 'next/router'
import Nav from '../../components/Nav'
import { useToast } from '../../components/Toast'
import { COURSES } from '../../lib/courses'

export default function CoursePage() {
  const router = useRouter()
  const { id } = router.query
  const toast = useToast()
  const [tab, setTab] = useState('audio')
  const [activeChapter, setActiveChapter] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [answers, setAnswers] = useState({})

  const course = COURSES[id]
  if (!course) return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content" style={{ textAlign:'center', paddingTop:60 }}>
        <div style={{ fontSize:'3rem', marginBottom:16 }}>📚</div>
        <h2 style={{ fontFamily:'Fraunces,serif', fontWeight:800, marginBottom:12 }}>Cursus niet gevonden</h2>
        <button className="btn-orange" onClick={() => router.push('/home')}>← Terug naar home</button>
      </div>
    </div>
  )

  function answer(qIdx, oIdx) {
    if (answers[qIdx] !== undefined) return
    const correct = course.quiz[qIdx].correct === oIdx
    setAnswers(prev => ({ ...prev, [qIdx]: { chosen: oIdx, correct } }))
    toast(correct ? '✅ Correct!' : '❌ Niet helemaal, probeer opnieuw!')
  }

  const TABS = ['audio','samenvatting','quiz','video']
  const TAB_LABELS = { audio:'🎧 Audio', samenvatting:'📄 Samenvatting', quiz:'❓ Quiz', video:'🎬 Video' }

  return (
    <div className="page-wrapper">
      <Nav />
      <div className="page-content" style={{ maxWidth:900 }}>

        <button className="btn-outline" style={{ fontSize:'0.82rem', padding:'8px 16px', marginBottom:20 }} onClick={() => router.back()}>← Terug</button>

        {/* Header */}
        <div style={{ display:'flex', gap:20, alignItems:'flex-start', marginBottom:28, flexWrap:'wrap' }}>
          <div style={{ width:80, height:80, borderRadius:20, background:course.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2.4rem', flexShrink:0 }}>
            {course.icon}
          </div>
          <div style={{ flex:1 }}>
            <h1 style={{ fontFamily:'Fraunces,serif', fontSize:'1.8rem', fontWeight:800, marginBottom:8 }}>{course.title}</h1>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:12 }}>
              {[`📚 ${course.subject}`, `⏱ ${course.duration} min`, course.source === 'eigen' ? '📦 Jouw cursus' : '🛒 Marketplace'].map(p => (
                <span key={p} style={{ display:'flex', alignItems:'center', gap:5, padding:'4px 12px', borderRadius:50, fontSize:'0.78rem', fontWeight:700, background:'#fef3e8', color:'#6b5844', border:'1px solid #f0e4d4' }}>{p}</span>
              ))}
            </div>
            <div style={{ fontSize:'0.82rem', color:'#a8957f', fontWeight:600, marginBottom:6 }}>Voortgang: {course.progress}%</div>
            <div style={{ background:'#f0e4d4', borderRadius:50, height:8, maxWidth:300, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${course.progress}%`, background:'linear-gradient(90deg,#f97316,#fbbf24)', borderRadius:50 }} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', gap:4, borderBottom:'2px solid #f0e4d4', marginBottom:28 }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding:'10px 20px', border:'none', background:'none',
              fontFamily:'Nunito,sans-serif', fontWeight:700, fontSize:'0.9rem',
              color: tab===t ? '#f97316' : '#a8957f',
              borderBottom: tab===t ? '3px solid #f97316' : '3px solid transparent',
              marginBottom:-2, cursor:'pointer', transition:'all 0.2s'
            }}>{TAB_LABELS[t]}</button>
          ))}
        </div>

        {/* AUDIO */}
        {tab === 'audio' && (
          <div>
            <div className="card" style={{ padding:28, marginBottom:16 }}>
              <div style={{ fontSize:'0.78rem', fontWeight:700, color:'#f97316', textTransform:'uppercase', letterSpacing:1, marginBottom:8 }}>
                Hoofdstuk {activeChapter + 1} van {course.chapters.length}
              </div>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.3rem', fontWeight:700, marginBottom:18 }}>
                {course.chapters[activeChapter].title}
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:12 }}>
                <button onClick={() => { setPlaying(!playing); toast(playing ? '⏸ Gepauzeerd' : '▶ Afgespeeld') }} style={{
                  width:52, height:52, borderRadius:'50%', background:'#f97316', border:'none',
                  color:'white', fontSize:'1.2rem', display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow:'0 4px 14px rgba(249,115,22,0.35)', transition:'all 0.2s', flexShrink:0
                }}>{playing ? '⏸' : '▶'}</button>
                <div style={{ flex:1 }}>
                  <div style={{ height:6, background:'#f0e4d4', borderRadius:50, position:'relative', overflow:'visible' }}>
                    <div style={{ height:'100%', width: playing ? '45%' : '0%', background:'linear-gradient(90deg,#f97316,#fbbf24)', borderRadius:50, transition:'width 0.5s' }} />
                  </div>
                  <div style={{ fontSize:'0.78rem', color:'#a8957f', fontWeight:600, textAlign:'right', marginTop:6 }}>
                    {playing ? '8:30' : '0:00'} / {course.chapters[activeChapter].duration}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding:24, background:'#fef3e8' }}>
              <div style={{ fontSize:'0.75rem', fontWeight:700, color:'#a8957f', textTransform:'uppercase', letterSpacing:1, marginBottom:14 }}>Hoofdstukken</div>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                {course.chapters.map((ch, i) => (
                  <div key={i} onClick={() => { setActiveChapter(i); setPlaying(false) }} style={{
                    display:'flex', alignItems:'center', gap:10, padding:'10px 14px',
                    borderRadius:12, cursor:'pointer', transition:'all 0.2s', fontSize:'0.88rem', fontWeight:600,
                    background: i===activeChapter ? '#fff7ed' : 'transparent',
                    color: i===activeChapter ? '#f97316' : '#6b5844',
                  }}>
                    <div style={{ width:22, height:22, borderRadius:'50%', background: i===activeChapter ? '#f97316' : '#e8d5bf', color: i===activeChapter ? 'white' : '#a8957f', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.7rem', fontWeight:800, flexShrink:0 }}>{i+1}</div>
                    {ch.title}
                    <span style={{ marginLeft:'auto', fontSize:'0.75rem', color:'#a8957f' }}>{ch.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SAMENVATTING */}
        {tab === 'samenvatting' && (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {course.summary.map((s, i) => (
              <div key={i} className="card" style={{ padding:28 }}>
                <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'1.1rem', fontWeight:700, color:'#f97316', marginBottom:14 }}>{s.title}</h3>
                <p style={{ color:'#6b5844', lineHeight:1.8, marginBottom:16 }}>{s.intro}</p>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {s.points.map((p, j) => (
                    <div key={j} style={{ display:'flex', gap:10, padding:'10px 14px', background:'#fff7ed', border:'1px solid #fed7aa', borderRadius:12, fontSize:'0.88rem' }}>
                      <span style={{ color:'#f97316', fontWeight:800, flexShrink:0 }}>→</span>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* QUIZ */}
        {tab === 'quiz' && (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {course.quiz.map((q, qi) => {
              const ans = answers[qi]
              return (
                <div key={qi} className="card" style={{ padding:28 }}>
                  <div style={{ fontSize:'0.75rem', fontWeight:700, color:'#f97316', textTransform:'uppercase', letterSpacing:1, marginBottom:10 }}>
                    Vraag {qi+1} van {course.quiz.length}
                  </div>
                  <div style={{ fontFamily:'Fraunces,serif', fontSize:'1.1rem', fontWeight:700, marginBottom:18 }}>{q.question}</div>
                  <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:12 }}>
                    {q.options.map((o, oi) => {
                      let bg = 'white', border = '#f0e4d4', color = '#1c1410'
                      if (ans) {
                        if (oi === q.correct) { bg='#ecfdf5'; border='#34d399'; color='#065f46' }
                        else if (oi === ans.chosen && !ans.correct) { bg='#fff1f2'; border='#fb7185'; color='#9f1239' }
                      }
                      return (
                        <div key={oi} onClick={() => answer(qi, oi)} style={{
                          padding:'12px 16px', border:`2px solid ${border}`, borderRadius:12,
                          cursor: ans ? 'default' : 'pointer', fontWeight:600, fontSize:'0.9rem',
                          background:bg, color, transition:'all 0.2s'
                        }}>{o}</div>
                      )
                    })}
                  </div>
                  {ans && (
                    <div style={{
                      padding:'10px 14px', borderRadius:12, fontSize:'0.85rem', fontWeight:600,
                      background: ans.correct ? '#ecfdf5' : '#fff1f2',
                      color: ans.correct ? '#065f46' : '#9f1239',
                      border: `1px solid ${ans.correct ? '#a7f3d0' : '#fecdd3'}`,
                    }}>
                      {ans.correct ? q.feedback.good : q.feedback.bad}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* VIDEO */}
        {tab === 'video' && (
          <div>
            <div className="card" style={{ overflow:'hidden', marginBottom:16 }}>
              <div onClick={() => toast('Video wordt geladen... 🎬')} style={{
                height:300, background:'linear-gradient(145deg,#1c1410,#2d1f14)',
                display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative'
              }}>
                <div style={{ position:'absolute', top:16, left:16, right:16, display:'flex', justifyContent:'space-between' }}>
                  <span style={{ padding:'4px 12px', borderRadius:50, background:'rgba(249,115,22,0.7)', color:'white', fontSize:'0.72rem', fontWeight:700 }}>🎬 AI-uitlegvideo</span>
                  <span style={{ padding:'4px 12px', borderRadius:50, background:'rgba(0,0,0,0.4)', color:'white', fontSize:'0.72rem', fontWeight:700 }}>{course.videoDuration}</span>
                </div>
                <div style={{ width:72, height:72, borderRadius:'50%', background:'rgba(255,255,255,0.15)', backdropFilter:'blur(8px)', border:'2px solid rgba(255,255,255,0.3)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem', color:'white' }}>▶</div>
              </div>
              <div style={{ padding:20 }}>
                <h3 style={{ fontFamily:'Fraunces,serif', fontWeight:700, marginBottom:6 }}>{course.videoTitle}</h3>
                <p style={{ fontSize:'0.85rem', color:'#6b5844' }}>{course.videoDesc}</p>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              {course.chapters.slice(0,2).map((ch, i) => (
                <div key={i} className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => toast('Video wordt geladen... 🎬')}>
                  <div style={{ height:140, background:'linear-gradient(145deg,#1c1410,#2d1f14)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', position:'relative' }}>
                    {course.icon}
                    <div style={{ position:'absolute', top:8, left:8, right:8, display:'flex', justifyContent:'space-between' }}>
                      <span style={{ padding:'2px 9px', borderRadius:50, background:'rgba(249,115,22,0.6)', color:'white', fontSize:'0.65rem', fontWeight:700 }}>H{i+1}</span>
                      <span style={{ padding:'2px 9px', borderRadius:50, background:'rgba(0,0,0,0.4)', color:'white', fontSize:'0.65rem', fontWeight:700 }}>~2 min</span>
                    </div>
                  </div>
                  <div style={{ padding:12 }}>
                    <h3 style={{ fontFamily:'Fraunces,serif', fontSize:'0.9rem', fontWeight:700 }}>{ch.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
