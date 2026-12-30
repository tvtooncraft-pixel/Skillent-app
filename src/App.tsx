import {
  useEffect,
  useMemo,
  useState,
  type FormEvent
} from 'react'

type Language = 'English' | 'Malayalam'

type Tab =
  | 'Home'
  | 'Skill Library'
  | 'My Progress'
  | 'Parent Dashboard'
  | 'About'
  | 'Profile'

type Skill = {
  title: string
  category: string
  description: string
  age: string
  xp: number
}

type Profile = {
  role: 'Student' | 'Parent'
  name: string
  parentName?: string
  ageGroup: string
}

const skills: Skill[] = [
  {
    title: 'Speak with Confidence',
    category: 'Communication',
    description: 'Practise introducing an idea clearly and confidently.',
    age: '4–11',
    xp: 20
  },
  {
    title: 'Think of a New Way',
    category: 'Creativity',
    description: 'Explore more than one solution to a simple challenge.',
    age: '4–11',
    xp: 25
  },
  {
    title: 'Solve the Everyday Problem',
    category: 'Problem Solving',
    description: 'Break a real-life problem into manageable steps.',
    age: '12–17',
    xp: 30
  },
  {
    title: 'Lead a Small Team',
    category: 'Leadership',
    description: 'Set a shared goal, listen and divide responsibilities.',
    age: '12–17',
    xp: 35
  },
  {
    title: 'Make a Smart Decision',
    category: 'Decision Making',
    description: 'Compare options, outcomes and trade-offs.',
    age: '18–24',
    xp: 40
  },
  {
    title: 'Plan Your Time',
    category: 'Life Skills',
    description: 'Turn priorities into a realistic weekly plan.',
    age: '25+',
    xp: 30
  },
  {
    title: 'Understand Your Emotions',
    category: 'Emotional Intelligence',
    description: 'Name emotions and choose a constructive response.',
    age: 'All ages',
    xp: 25
  },
  {
    title: 'Digital Awareness',
    category: 'Digital Literacy',
    description: 'Recognise safe, responsible and thoughtful online behaviour.',
    age: '12+',
    xp: 35
  }
]

const ageGroups = ['4–11', '12–17', '18–24', '25+']

const initialProfile: Profile = {
  role: 'Student',
  name: 'Learner',
  ageGroup: '12–17'
}

const logo = `${import.meta.env.BASE_URL}assets/skillent-logo.png`
const founderPhoto = `${import.meta.env.BASE_URL}assets/founder.jpg`

function loadProfile(): Profile | null {
  try {
    const saved = localStorage.getItem('skillent-profile')
    if (!saved) return null

    const parsed = JSON.parse(saved)
    if (typeof parsed.name !== 'string' || !parsed.name.trim() || parsed.name === 'Learner') {
      return null
    }

    return {
      role: parsed.role === 'Parent' ? 'Parent' : 'Student',
      name: parsed.name,
      parentName: typeof parsed.parentName === 'string' ? parsed.parentName : '',
      ageGroup: ageGroups.includes(parsed.ageGroup) ? parsed.ageGroup : '12–17'
    }
  } catch {
    return null
  }
}

function loadCompletedSkills(): string[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem('skillent-done') || '[]'
    )
    return Array.isArray(saved)
      ? saved.filter((item): item is string => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

const translations = {
  English: {
    home: 'Home',
    library: 'Skill Library',
    progress: 'My Progress',
    parent: 'Parent Dashboard',
    about: 'About SKILLENT',
    profile: 'Profile',
    welcome: 'Welcome back',
    explore: 'Build skills for life',
    start: 'Explore activities',
    journey: 'YOUR GROWTH JOURNEY',
    platform: 'SKILL DEVELOPMENT PLATFORM',
    xp: 'YOUR XP',
    experience: 'Experience points',
    activities: 'ACTIVITIES',
    completed: 'Completed',
    stage: 'YOUR STAGE',
    ageGroup: 'Age group',
    growing: 'KEEP GROWING',
    recommended: 'Recommended for you',
    viewLibrary: 'View library',
    discover: 'DISCOVER & PRACTISE',
    myJourney: 'YOUR JOURNEY SO FAR',
    savedDevice: 'Progress is saved on this device.',
    completedActivities: 'activities completed',
    keepPractising: 'Keep practising to build confidence and consistency.',
    empty: 'Your completed activities will appear here.',
    learningSpace: 'YOUR LEARNING SPACE',
    settings: 'Profile & Settings',
    profileDescription: 'Set the learner profile used to adapt activities.',
    learnerName: 'Learner name',
    saveProfile: 'Save profile',
    parentTitle: 'Parent Dashboard',
    parentDescription: 'Monitor learning activity and progress on this device.',
    learnerOverview: 'LEARNER OVERVIEW',
    totalXP: 'Total XP earned',
    progressLabel: 'Overall activity completion',
    completedList: 'Completed activities',
    noActivity: 'No activities completed yet.',
    aboutTitle: 'Building People, Not Just Students.',
    aboutDescription: 'SKILLENT is an activity-based skill development initiative designed to help people build confidence, communication, creativity, critical thinking and practical life skills.',
    mission: 'Our Mission',
    missionDescription: 'To make meaningful skill development accessible through practical, engaging and age-appropriate learning experiences.',
    founder: 'Founder & CEO',
    founderName: 'Mohammed Shaheer K',
    founderDescription: 'Building SKILLENT with a focus on helping learners develop capabilities beyond textbooks and examinations.',
    privacy: 'Privacy: this version stores profile and progress locally in this browser. It does not provide cloud sync or user accounts.',
    markComplete: 'Mark complete',
    completedButton: 'Completed',
    age: 'Age',
    greatWork: 'Great work!',
    earned: 'XP earned.',
    profileSaved: 'Profile saved on this device.',
    footer: 'Building People, Not Just Students.'
  },
  Malayalam: {
    home: 'ഹോം',
    library: 'സ്കിൽ ലൈബ്രറി',
    progress: 'എന്റെ പുരോഗതി',
    parent: 'രക്ഷിതാക്കളുടെ ഡാഷ്ബോർഡ്',
    about: 'SKILLENT-നെക്കുറിച്ച്',
    profile: 'പ്രൊഫൈൽ',
    welcome: 'വീണ്ടും സ്വാഗതം',
    explore: 'ജീവിതത്തിനാവശ്യമായ കഴിവുകൾ വളർത്താം',
    start: 'പ്രവർത്തനങ്ങൾ കാണുക',
    journey: 'നിങ്ങളുടെ വളർച്ചാ യാത്ര',
    platform: 'നൈപുണ്യ വികസന പ്ലാറ്റ്ഫോം',
    xp: 'നിങ്ങളുടെ XP',
    experience: 'അനുഭവ പോയിന്റുകൾ',
    activities: 'പ്രവർത്തനങ്ങൾ',
    completed: 'പൂർത്തിയാക്കി',
    stage: 'നിങ്ങളുടെ ഘട്ടം',
    ageGroup: 'പ്രായ വിഭാഗം',
    growing: 'തുടർന്നും വളരുക',
    recommended: 'നിങ്ങൾക്കായി തിരഞ്ഞെടുത്തത്',
    viewLibrary: 'ലൈബ്രറി കാണുക',
    discover: 'കണ്ടെത്തുക, പരിശീലിക്കുക',
    myJourney: 'നിങ്ങളുടെ ഇതുവരെയുള്ള യാത്ര',
    savedDevice: 'പുരോഗതി ഈ ഉപകരണത്തിൽ സൂക്ഷിക്കുന്നു.',
    completedActivities: 'പ്രവർത്തനങ്ങൾ പൂർത്തിയാക്കി',
    keepPractising: 'ആത്മവിശ്വാസവും സ്ഥിരതയും വളർത്താൻ പരിശീലനം തുടരുക.',
    empty: 'പൂർത്തിയാക്കിയ പ്രവർത്തനങ്ങൾ ഇവിടെ കാണാം.',
    learningSpace: 'നിങ്ങളുടെ പഠന ഇടം',
    settings: 'പ്രൊഫൈൽ, ക്രമീകരണങ്ങൾ',
    profileDescription: 'പഠിതാവിന്റെ വിവരങ്ങൾ ക്രമീകരിക്കുക.',
    learnerName: 'പഠിതാവിന്റെ പേര്',
    saveProfile: 'പ്രൊഫൈൽ സൂക്ഷിക്കുക',
    parentTitle: 'രക്ഷിതാക്കളുടെ ഡാഷ്ബോർഡ്',
    parentDescription: 'ഈ ഉപകരണത്തിലെ പഠന പ്രവർത്തനങ്ങളും പുരോഗതിയും നിരീക്ഷിക്കുക.',
    learnerOverview: 'പഠിതാവിന്റെ വിവരങ്ങൾ',
    totalXP: 'ആകെ നേടിയ XP',
    progressLabel: 'പ്രവർത്തനങ്ങളുടെ പൂർത്തീകരണം',
    completedList: 'പൂർത്തിയാക്കിയ പ്രവർത്തനങ്ങൾ',
    noActivity: 'ഇതുവരെ പ്രവർത്തനങ്ങളൊന്നും പൂർത്തിയാക്കിയിട്ടില്ല.',
    aboutTitle: 'വിദ്യാർത്ഥികളെ മാത്രമല്ല, വ്യക്തികളെയും വളർത്തുക.',
    aboutDescription: 'ആത്മവിശ്വാസം, ആശയവിനിമയം, സർഗാത്മകത, വിമർശനാത്മക ചിന്ത, ജീവിത നൈപുണ്യങ്ങൾ എന്നിവ വളർത്താൻ രൂപകൽപ്പന ചെയ്ത പ്രവർത്തനാധിഷ്ഠിത നൈപുണ്യ വികസന സംരംഭമാണ് SKILLENT.',
    mission: 'ഞങ്ങളുടെ ദൗത്യം',
    missionDescription: 'പ്രായത്തിന് അനുയോജ്യമായ പ്രായോഗികവും ആകർഷകവുമായ പഠനാനുഭവങ്ങളിലൂടെ നൈപുണ്യ വികസനം എല്ലാവർക്കും ലഭ്യമാക്കുക.',
    founder: 'സ്ഥാപകനും CEO-യും',
    founderName: 'Mohammed Shaheer K',
    founderDescription: 'പാഠപുസ്തകങ്ങൾക്കും പരീക്ഷകൾക്കും അതീതമായ കഴിവുകൾ വളർത്താൻ പഠിതാക്കളെ സഹായിക്കുക എന്ന ലക്ഷ്യത്തോടെ SKILLENT നിർമ്മിക്കുന്നു.',
    privacy: 'സ്വകാര്യത: ഈ പതിപ്പ് പ്രൊഫൈലും പുരോഗതിയും ഈ ബ്രൗസറിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്. അക്കൗണ്ടുകളോ ക്ലൗഡ് സിങ്കോ ലഭ്യമല്ല.',
    markComplete: 'പൂർത്തിയാക്കിയതായി അടയാളപ്പെടുത്തുക',
    completedButton: 'പൂർത്തിയാക്കി',
    age: 'പ്രായം',
    greatWork: 'മികച്ച പ്രവർത്തനം!',
    earned: 'XP നേടി.',
    profileSaved: 'പ്രൊഫൈൽ ഈ ഉപകരണത്തിൽ സൂക്ഷിച്ചു.',
    footer: 'വ്യക്തികളെ വളർത്തുക, വിദ്യാർത്ഥികളെ മാത്രം അല്ല.'
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(loadProfile)
  const activeProfile = profile ?? initialProfile
  const [tab, setTab] = useState<Tab>(() =>
    profile?.role === 'Parent' ? 'Parent Dashboard' : 'Home'
  )
  const [done, setDone] = useState<string[]>(loadCompletedSkills)
  const [name, setName] = useState(profile?.name ?? '')
  const [ageGroup, setAgeGroup] = useState(profile?.ageGroup ?? '12–17')

  const [accountType, setAccountType] = useState<'Student' | 'Parent'>('Student')
  const [parentName, setParentName] = useState('')
  const [childName, setChildName] = useState('')
  const [onboardingAge, setOnboardingAge] = useState('4–11')

  const [language, setLanguage] = useState<Language>(() => {
    return localStorage.getItem('skillent-language') === 'Malayalam'
      ? 'Malayalam'
      : 'English'
  })

  const [notice, setNotice] = useState('')

  const labels = translations[language]

  useEffect(() => {
    if (profile) {
      localStorage.setItem('skillent-profile', JSON.stringify(profile))
    }
  }, [profile])

  useEffect(() => {
    localStorage.setItem('skillent-done', JSON.stringify(done))
  }, [done])

  useEffect(() => {
    localStorage.setItem('skillent-language', language)
  }, [language])

  const visibleSkills = useMemo(() => {
    const minimumAge = Number(activeProfile.ageGroup.split('–')[0].replace('+', ''))

    return skills.filter(skill => {
      if (skill.age === 'All ages') return true
      if (skill.age === '12+') return minimumAge >= 12

      return skill.age === activeProfile.ageGroup
    })
  }, [activeProfile.ageGroup])

  const xp = done.reduce((sum, title) => {
    return sum + (skills.find(skill => skill.title === title)?.xp || 0)
  }, 0)

  const completionPercentage = Math.round(
    (done.length / skills.length) * 100
  )

  const complete = (skill: Skill) => {
    if (done.includes(skill.title)) return

    setDone(previous => [...previous, skill.title])
    setNotice(`${labels.greatWork} ${skill.xp} ${labels.earned}`)

    window.setTimeout(() => setNotice(''), 2600)
  }

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const updatedProfile: Profile = {
      role: activeProfile.role,
      name: name.trim() || 'Learner',
      parentName: activeProfile.parentName || '',
      ageGroup
    }

    setProfile(updatedProfile)
    setNotice(labels.profileSaved)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const submitOnboarding = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const learnerName = accountType === 'Student' ? name.trim() : childName.trim()
    if (!learnerName) return

    const newProfile: Profile = {
      role: accountType,
      name: learnerName,
      parentName: accountType === 'Parent' ? parentName.trim() : '',
      ageGroup: onboardingAge
    }

    setProfile(newProfile)
    setName(learnerName)
    setAgeGroup(onboardingAge)
    setTab(accountType === 'Parent' ? 'Parent Dashboard' : 'Home')
  }

  const navItems: { id: Tab; label: string; icon: string }[] = [
    { id: 'Home', label: labels.home, icon: '⌂' },
    { id: 'Skill Library', label: labels.library, icon: '◇' },
    { id: 'My Progress', label: labels.progress, icon: '↗' },
    { id: 'Parent Dashboard', label: labels.parent, icon: '▤' },
    { id: 'About', label: labels.about, icon: 'ⓘ' },
    { id: 'Profile', label: labels.profile, icon: '○' }
  ]

  if (!profile) {
    return (
      <div className="onboarding-shell">
        <div className="onboarding-glow onboarding-glow-one" />
        <div className="onboarding-glow onboarding-glow-two" />
        <main className="onboarding-card">
          <div className="onboarding-brand">
            <img src={logo} alt="SKILLENT official logo" />
            <span>SKILLENT</span>
          </div>

          <div className="onboarding-intro">
            <span className="eyebrow">BEYOND LEARNING. INTO LIFE.</span>
            <h1>Every great journey starts with you.</h1>
            <p>Create a simple profile to discover activities designed around your learning journey.</p>
          </div>

          <form className="onboarding-form" onSubmit={submitOnboarding}>
            <span className="form-section-label">CHOOSE YOUR EXPERIENCE</span>
            <div className="role-options">
              <button
                type="button"
                className={accountType === 'Student' ? 'role-option selected' : 'role-option'}
                onClick={() => setAccountType('Student')}
              >
                <span className="role-symbol">✦</span>
                <strong>I'm a student</strong>
                <small>Explore skills and track my growth</small>
              </button>
              <button
                type="button"
                className={accountType === 'Parent' ? 'role-option selected' : 'role-option'}
                onClick={() => setAccountType('Parent')}
              >
                <span className="role-symbol">◈</span>
                <strong>I'm a parent</strong>
                <small>Support my child's learning journey</small>
              </button>
            </div>

            <span className="form-section-label">YOUR PROFILE</span>

            {accountType === 'Student' ? (
              <label className="onboarding-field">
                <span>Your full name</span>
                <input
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder="Enter your name"
                  maxLength={40}
                  autoComplete="name"
                  required
                />
              </label>
            ) : (
              <>
                <label className="onboarding-field">
                  <span>Parent or guardian name</span>
                  <input
                    value={parentName}
                    onChange={event => setParentName(event.target.value)}
                    placeholder="Enter parent or guardian name"
                    maxLength={40}
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="onboarding-field">
                  <span>Child's name</span>
                  <input
                    value={childName}
                    onChange={event => setChildName(event.target.value)}
                    placeholder="Enter child's name"
                    maxLength={40}
                    required
                  />
                </label>
              </>
            )}

            <div className="onboarding-fields-row">
              <label className="onboarding-field">
                <span>{accountType === 'Parent' ? "Child's age group" : 'Your age group'}</span>
                <select value={onboardingAge} onChange={event => setOnboardingAge(event.target.value)}>
                  {ageGroups.map(age => <option key={age} value={age}>{age} years</option>)}
                </select>
              </label>
              <label className="onboarding-field">
                <span>Language</span>
                <select value={language} onChange={event => setLanguage(event.target.value as Language)}>
                  <option value="English">English</option>
                  <option value="Malayalam">മലയാളം</option>
                </select>
              </label>
            </div>

            <button className="onboarding-submit" type="submit">
              Create my learning space <span>→</span>
            </button>
            <p className="onboarding-privacy">No password needed. Your profile and progress stay on this device in this prototype.</p>
          </form>
        </main>
        <footer className="onboarding-footer">© {new Date().getFullYear()} SKILLENT · Building People, Not Just Students.</footer>
      </div>
    )
  }

  return (
    <div className="app-shell">

      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <img
            src={logo}
            alt="SKILLENT official logo"
            className="brand-logo"
          />
          <div>
            <strong>SKILLENT</strong>
            <small>Beyond Learning. Into Life.</small>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navItems.map(item => (
            <button
              key={item.id}
              className={tab === item.id ? 'nav active' : 'nav'}
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? 'page' : undefined}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-foot">
          Building People,
          <br />
          Not Just Students.
        </div>
      </aside>

      <main className="main">

        {/* Top Header */}
        <header className="topbar">
          <span className="eyebrow">{labels.platform}</span>

          <select
            aria-label="Language"
            value={language}
            onChange={event =>
              setLanguage(event.target.value as Language)
            }
          >
            <option value="English">English</option>
            <option value="Malayalam">മലയാളം</option>
          </select>
        </header>

        {/* Home */}
        {tab === 'Home' && (
          <>
            <section className="hero">
              <div>
                <span className="pill">{labels.journey}</span>

                <h1>
                  {labels.welcome}, {activeProfile.name}.
                </h1>

                <p>
                  {labels.explore}. Small steps today create confident futures.
                </p>

                <button
                  className="primary"
                  onClick={() => setTab('Skill Library')}
                >
                  {labels.start} <span>→</span>
                </button>
              </div>

              <div className="hero-art">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="spark">✦</div>
                <div className="hero-letter">S</div>
              </div>
            </section>

            <section className="stats">
              <div className="stat">
                <span>{labels.xp}</span>
                <strong>{xp}</strong>
                <small>{labels.experience}</small>
              </div>

              <div className="stat">
                <span>{labels.activities}</span>
                <strong>{done.length}</strong>
                <small>{labels.completed}</small>
              </div>

              <div className="stat">
                <span>{labels.stage}</span>
                <strong>{activeProfile.ageGroup}</strong>
                <small>{labels.ageGroup}</small>
              </div>
            </section>

            <div className="section-head">
              <div>
                <span className="eyebrow">{labels.growing}</span>
                <h2>{labels.recommended}</h2>
              </div>

              <button
                className="text-button"
                onClick={() => setTab('Skill Library')}
              >
                {labels.viewLibrary} →
              </button>
            </div>

            <div className="skill-grid">
              {visibleSkills.slice(0, 3).map((skill, index) => (
                <SkillCard
                  key={skill.title}
                  skill={skill}
                  index={index}
                  completed={done.includes(skill.title)}
                  onComplete={complete}
                  labels={labels}
                />
              ))}
            </div>
          </>
        )}

        {/* Skill Library */}
        {tab === 'Skill Library' && (
          <>
            <div className="page-heading">
              <span className="eyebrow">{labels.discover}</span>
              <h1>{labels.library}</h1>
              <p>
                Activities are selected for your age group: {activeProfile.ageGroup}.
              </p>
            </div>

            <div className="skill-grid">
              {visibleSkills.map((skill, index) => (
                <SkillCard
                  key={skill.title}
                  skill={skill}
                  index={index}
                  completed={done.includes(skill.title)}
                  onComplete={complete}
                  labels={labels}
                />
              ))}
            </div>
          </>
        )}

        {/* Learner Progress */}
        {tab === 'My Progress' && (
          <>
            <div className="page-heading">
              <span className="eyebrow">{labels.myJourney}</span>
              <h1>{labels.progress}</h1>
              <p>{labels.savedDevice}</p>
            </div>

            <div className="progress-panel">
              <div className="progress-number">
                {xp}
                <small>{labels.xp}</small>
              </div>

              <div>
                <h3>
                  {done.length} {labels.completedActivities}
                </h3>
                <p>{labels.keepPractising}</p>
              </div>
            </div>

            {done.length > 0 ? (
              <ul className="completed">
                {done.map(title => (
                  <li key={title}>✓ {title}</li>
                ))}
              </ul>
            ) : (
              <p className="empty">{labels.empty}</p>
            )}
          </>
        )}

        {/* Separate Parent Dashboard */}
        {tab === 'Parent Dashboard' && (
          <>
            <div className="page-heading">
              <span className="eyebrow">{labels.learnerOverview}</span>
              <h1>{labels.parentTitle}</h1>
              <p>{labels.parentDescription}</p>
            </div>

            <section className="parent-profile">
              <div className="parent-avatar">
                {activeProfile.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="eyebrow">LEARNER</span>
                <h2>{activeProfile.name}</h2>
                <p>{labels.ageGroup}: {activeProfile.ageGroup}</p>
                {activeProfile.role === 'Parent' && activeProfile.parentName && (
                  <p className="guardian-name">Parent / Guardian: {activeProfile.parentName}</p>
                )}
              </div>
            </section>

            <section className="stats parent-stats">
              <div className="stat">
                <span>{labels.totalXP}</span>
                <strong>{xp}</strong>
                <small>{labels.experience}</small>
              </div>

              <div className="stat">
                <span>{labels.activities}</span>
                <strong>{done.length}</strong>
                <small>{labels.completed}</small>
              </div>

              <div className="stat">
                <span>{labels.progressLabel}</span>
                <strong>{completionPercentage}%</strong>
                <small>{done.length} / {skills.length}</small>
              </div>
            </section>

            <section className="parent-progress">
              <div className="section-head">
                <h2>{labels.progressLabel}</h2>
                <strong>{completionPercentage}%</strong>
              </div>

              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </section>

            <section className="parent-activities">
              <h2>{labels.completedList}</h2>

              {done.length > 0 ? (
                <ul className="completed">
                  {done.map(title => (
                    <li key={title}>✓ {title}</li>
                  ))}
                </ul>
              ) : (
                <p className="empty">{labels.noActivity}</p>
              )}
            </section>

            <p className="privacy-note">{labels.privacy}</p>
          </>
        )}

        {/* About SKILLENT */}
        {tab === 'About' && (
          <>
            <div className="page-heading">
              <span className="eyebrow">OUR IDENTITY</span>
              <h1>{labels.about}</h1>
              <p>{labels.aboutTitle}</p>
            </div>

            <section className="about-section">
              <img
                src={logo}
                alt="Official SKILLENT logo"
                className="about-logo"
              />

              <h2>{labels.aboutTitle}</h2>
              <p>{labels.aboutDescription}</p>
            </section>

            <section className="mission-section">
              <span className="eyebrow">SKILLENT</span>
              <h2>{labels.mission}</h2>
              <p>{labels.missionDescription}</p>
            </section>

            <section className="founder-section">
              <div className="founder-image-wrap">
                <img
                  src={founderPhoto}
                  alt="Mohammed Shaheer K, Founder and CEO of SKILLENT"
                  className="founder-image"
                  loading="lazy"
                />
              </div>

              <div className="founder-content">
                
                <span className="eyebrow">{labels.founder}</span>
                <h2>{labels.founderName}</h2>
                <p>{labels.founderDescription}</p>
              </div>
            </section>
          </>
        )}

        {/* Learner Profile */}
        {tab === 'Profile' && (
          <>
            <div className="page-heading">
              <span className="eyebrow">{labels.learningSpace}</span>
              <h1>{labels.settings}</h1>
              <p>{labels.profileDescription}</p>
            </div>

            <form className="profile-form" onSubmit={saveProfile}>
              <label>
                {labels.learnerName}
                <input
                  value={name}
                  onChange={event => setName(event.target.value)}
                  maxLength={40}
                  required
                />
              </label>

              <label>
                {labels.ageGroup}
                <select
                  value={ageGroup}
                  onChange={event => setAgeGroup(event.target.value)}
                >
                  {ageGroups.map(age => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
              </label>

              <button className="primary" type="submit">
                {labels.saveProfile}
              </button>
            </form>

            <p className="privacy-note">{labels.privacy}</p>
          </>
        )}

        {/* Notification */}
        {notice && (
          <div className="toast" role="status">
            {notice}
          </div>
        )}

        <footer>
          © {new Date().getFullYear()} SKILLENT · {labels.footer}
        </footer>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(item => (
          <button
            key={item.id}
            className={
              tab === item.id
                ? 'mobile-nav-item active'
                : 'mobile-nav-item'
            }
            onClick={() => setTab(item.id)}
            aria-label={item.label}
            aria-current={tab === item.id ? 'page' : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

/* Skill Activity Card */
function SkillCard({
  skill,
  index,
  completed,
  onComplete,
  labels
}: {
  skill: Skill
  index: number
  completed: boolean
  onComplete: (skill: Skill) => void
  labels: typeof translations.English
}) {
  return (
    <article className="skill-card">
      <div className={`skill-icon tone-${index % 4}`}>
        {['✦', '◎', '↗', '◇'][index % 4]}
      </div>

      <div className="card-meta">
        <span>{skill.category}</span>
        <span>{skill.xp} XP</span>
      </div>

      <h3>{skill.title}</h3>
      <p>{skill.description}</p>

      <div className="card-bottom">
        <small>{labels.age} {skill.age}</small>

        <button
          disabled={completed}
          onClick={() => onComplete(skill)}
        >
          {completed
            ? `${labels.completedButton} ✓`
            : labels.markComplete}
        </button>
      </div>
    </article>
  )
}

