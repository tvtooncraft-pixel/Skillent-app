import { useEffect, useMemo, useState } from 'react'

type Skill = { title: string; category: string; description: string; age: string; xp: number }
const skills: Skill[] = [
  { title: 'Speak with Confidence', category: 'Communication', description: 'Practise introducing an idea clearly and confidently.', age: '4–11', xp: 20 },
  { title: 'Think of a New Way', category: 'Creativity', description: 'Explore more than one solution to a simple challenge.', age: '4–11', xp: 25 },
  { title: 'Solve the Everyday Problem', category: 'Problem Solving', description: 'Break a real-life problem into manageable steps.', age: '12–17', xp: 30 },
  { title: 'Lead a Small Team', category: 'Leadership', description: 'Set a shared goal, listen and divide responsibilities.', age: '12–17', xp: 35 },
  { title: 'Make a Smart Decision', category: 'Decision Making', description: 'Compare options, outcomes and trade-offs.', age: '18–24', xp: 40 },
  { title: 'Plan Your Time', category: 'Life Skills', description: 'Turn priorities into a realistic weekly plan.', age: '25+', xp: 30 },
  { title: 'Understand Your Emotions', category: 'Emotional Intelligence', description: 'Name emotions and choose a constructive response.', age: 'All ages', xp: 25 },
  { title: 'Digital Awareness', category: 'Digital Literacy', description: 'Recognise safe, responsible and thoughtful online behaviour.', age: '12+', xp: 35 }
]
const ageGroups = ['4–11', '12–17', '18–24', '25+']
const initialProfile = { name: 'Learner', ageGroup: '12–17' }

export default function App() {
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('skillent-profile') || 'null') || initialProfile }
    catch { return initialProfile }
  })
  const [tab, setTab] = useState('Home')
  const [done, setDone] = useState<string[]>(() => JSON.parse(localStorage.getItem('skillent-done') || '[]'))
  const [name, setName] = useState(profile.name)
  const [ageGroup, setAgeGroup] = useState(profile.ageGroup)
  const [language, setLanguage] = useState(localStorage.getItem('skillent-language') || 'English')
  const [notice, setNotice] = useState('')

  useEffect(() => { localStorage.setItem('skillent-profile', JSON.stringify(profile)) }, [profile])
  useEffect(() => { localStorage.setItem('skillent-done', JSON.stringify(done)) }, [done])
  useEffect(() => { localStorage.setItem('skillent-language', language) }, [language])

  const visibleSkills = useMemo(() => skills.filter(s => s.age === ageGroup || s.age === 'All ages' || (ageGroup === '18–24' && s.age === '12+')), [ageGroup])
  const xp = done.reduce((sum, title) => sum + (skills.find(s => s.title === title)?.xp || 0), 0)
  const complete = (skill: Skill) => {
    if (!done.includes(skill.title)) {
      setDone([...done, skill.title])
      setNotice(`Great work! ${skill.xp} XP earned.`)
      window.setTimeout(() => setNotice(''), 2600)
    }
  }
  const labels = language === 'Malayalam'
    ? { home: 'ഹോം', library: 'സ്കിൽ ലൈബ്രറി', progress: 'പുരോഗതി', profile: 'പ്രൊഫൈൽ', welcome: 'വീണ്ടും സ്വാഗതം', explore: 'നിങ്ങളുടെ കഴിവുകൾ വളർത്താം', start: 'പഠനം ആരംഭിക്കുക' }
    : { home: 'Home', library: 'Skill Library', progress: 'My Progress', profile: 'Profile', welcome: 'Welcome back', explore: 'Build skills for life', start: 'Explore activities' }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">S</span><div><strong>SKILLENT</strong><small>Beyond Learning. Into Life.</small></div></div>
      <nav>{[labels.home, labels.library, labels.progress, labels.profile].map((item, i) =>
        <button key={item} className={(tab === ['Home','Skill Library','My Progress','Profile'][i]) ? 'nav active' : 'nav'} onClick={() => setTab(['Home','Skill Library','My Progress','Profile'][i])}>{['⌂','◇','↗','○'][i]} <span>{item}</span></button>
      )}</nav>
      <div className="sidebar-foot">Building People,<br/>Not Just Students.</div>
    </aside>
    <main className="main">
      <header className="topbar"><span className="eyebrow">SKILL DEVELOPMENT PLATFORM</span><select aria-label="Language" value={language} onChange={e => setLanguage(e.target.value)}><option>English</option><option>Malayalam</option></select></header>
      {tab === 'Home' && <><section className="hero"><div><span className="pill">YOUR GROWTH JOURNEY</span><h1>{labels.welcome}, {profile.name}.</h1><p>{labels.explore}. Small steps today create confident futures.</p><button className="primary" onClick={() => setTab('Skill Library')}>{labels.start} <span>→</span></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="spark">✦</div><div className="hero-letter">S</div></div></section>
        <section className="stats"><div className="stat"><span>YOUR XP</span><strong>{xp}</strong><small>Experience points</small></div><div className="stat"><span>ACTIVITIES</span><strong>{done.length}</strong><small>Completed</small></div><div className="stat"><span>YOUR STAGE</span><strong>{profile.ageGroup}</strong><small>Age group</small></div></section>
        <div className="section-head"><div><span className="eyebrow">KEEP GROWING</span><h2>Recommended for you</h2></div><button className="text-button" onClick={() => setTab('Skill Library')}>View library →</button></div>
        <div className="skill-grid">{visibleSkills.slice(0,3).map((s,i)=><SkillCard key={s.title} skill={s} index={i} completed={done.includes(s.title)} onComplete={complete}/>)}</div>
      </>}
      {tab === 'Skill Library' && <><div className="page-heading"><span className="eyebrow">DISCOVER & PRACTISE</span><h1>Skill Library</h1><p>Activities are selected for your age group: {profile.ageGroup}.</p></div><div className="skill-grid">{visibleSkills.map((s,i)=><SkillCard key={s.title} skill={s} index={i} completed={done.includes(s.title)} onComplete={complete}/>)}</div></>}
      {tab === 'My Progress' && <><div className="page-heading"><span className="eyebrow">YOUR JOURNEY SO FAR</span><h1>My Progress</h1><p>Progress is saved on this device.</p></div><div className="progress-panel"><div className="progress-number">{xp}<small>XP earned</small></div><div><h3>{done.length} activities completed</h3><p>Keep practising to build confidence and consistency.</p></div></div>{done.length ? <ul className="completed">{done.map(d=><li key={d}>✓ {d}</li>)}</ul> : <p className="empty">Your completed activities will appear here.</p>}</>}
      {tab === 'Profile' && <><div className="page-heading"><span className="eyebrow">YOUR LEARNING SPACE</span><h1>Profile & Settings</h1><p>Set the learner profile used to adapt activities.</p></div><form className="profile-form" onSubmit={e=>{e.preventDefault();setProfile({name:name.trim() || 'Learner',ageGroup});setNotice('Profile saved on this device.')}}><label>Learner name<input value={name} onChange={e=>setName(e.target.value)} maxLength={40}/></label><label>Age group<select value={ageGroup} onChange={e=>setAgeGroup(e.target.value)}>{ageGroups.map(a=><option key={a}>{a}</option>)}</select></label><button className="primary">Save profile</button></form><p className="privacy-note">Privacy: this starter version stores profile and progress locally in this browser. It does not provide cloud sync or user accounts.</p></>}
      {notice && <div className="toast" role="status">{notice}</div>}
      <footer>© {new Date().getFullYear()} SKILLENT · Building People, Not Just Students.</footer>
    </main>
  </div>
}
function SkillCard({skill,index,completed,onComplete}:{skill:Skill,index:number,completed:boolean,onComplete:(s:Skill)=>void}) {
  return <article className="skill-card"><div className={`skill-icon tone-${index%4}`}>{['✦','◎','↗','◇'][index%4]}</div><div className="card-meta"><span>{skill.category}</span><span>{skill.xp} XP</span></div><h3>{skill.title}</h3><p>{skill.description}</p><div className="card-bottom"><small>Age {skill.age}</small><button disabled={completed} onClick={()=>onComplete(skill)}>{completed ? 'Completed ✓' : 'Mark complete'}</button></div></article>
}