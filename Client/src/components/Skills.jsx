import { useEffect, useRef, useState } from 'react'
import './Skills.css'

const SKILLS = [
  { name: 'React.js',     cat: 'Frontend',  color: '#06b6d4', level: 'Advanced',     val: 92 },
  { name: 'JavaScript',   cat: 'Frontend',  color: '#f59e0b', level: 'Advanced',     val: 95 },
  { name: 'HTML5',        cat: 'Frontend',  color: '#f97316', level: 'Advanced',     val: 90 },
  { name: 'CSS3',         cat: 'Frontend',  color: '#38bdf8', level: 'Advanced',     val: 88 },
  { name: 'Tailwind CSS', cat: 'Frontend',  color: '#06b6d4', level: 'Advanced',     val: 90 },
  { name: 'ShadCN UI',    cat: 'Frontend',  color: '#8b5cf6', level: 'Intermediate', val: 82 },
  { name: 'Node.js',      cat: 'Backend',   color: '#10b981', level: 'Advanced',     val: 88 },
  { name: 'Express.js',   cat: 'Backend',   color: '#10b981', level: 'Advanced',     val: 86 },
  { name: 'Python',       cat: 'Backend',   color: '#3b82f6', level: 'Intermediate', val: 80 },
  { name: 'Java',         cat: 'Backend',   color: '#f97316', level: 'Intermediate', val: 75 },
  { name: 'REST APIs',    cat: 'Backend',   color: '#34d399', level: 'Advanced',     val: 90 },
  { name: 'Socket.IO',    cat: 'Backend',   color: '#a78bfa', level: 'Intermediate', val: 80 },
  { name: 'MongoDB',      cat: 'Database',  color: '#10b981', level: 'Advanced',     val: 86 },
  { name: 'MySQL',        cat: 'Database',  color: '#06b6d4', level: 'Intermediate', val: 80 },
  { name: 'SQL',          cat: 'Database',  color: '#3b82f6', level: 'Intermediate', val: 82 },
  { name: 'Firestore',    cat: 'Database',  color: '#f59e0b', level: 'Intermediate', val: 80 },
  { name: 'Redis',        cat: 'Database',  color: '#ef4444', level: 'Intermediate', val: 76 },
  { name: 'Git',          cat: 'Tools',     color: '#f97316', level: 'Advanced',     val: 88 },
  { name: 'GitHub',       cat: 'Tools',     color: '#94a3b8', level: 'Advanced',     val: 90 },
  { name: 'Docker',       cat: 'Tools',     color: '#3b82f6', level: 'Intermediate', val: 78 },
  { name: 'Firebase Auth',cat: 'Tools',     color: '#f59e0b', level: 'Intermediate', val: 84 },
  { name: 'Vercel',       cat: 'Tools',     color: '#e2e8f0', level: 'Advanced',     val: 86 },
  { name: 'Render',       cat: 'Tools',     color: '#10b981', level: 'Intermediate', val: 82 },
  { name: 'Netlify',      cat: 'Tools',     color: '#06b6d4', level: 'Intermediate', val: 80 },
  { name: 'Pandas',       cat: 'Data',      color: '#10b981', level: 'Intermediate', val: 76 },
  { name: 'NumPy',        cat: 'Data',      color: '#3b82f6', level: 'Intermediate', val: 72 },
  { name: 'Matplotlib',   cat: 'Data',      color: '#f97316', level: 'Intermediate', val: 70 },
  { name: 'PowerBI',      cat: 'Data',      color: '#f59e0b', level: 'Intermediate', val: 74 },
  { name: 'Groq AI',      cat: 'Other',     color: '#a78bfa', level: 'Intermediate', val: 82 },
  { name: 'EVM Blockchain',cat:'Other',     color: '#ec4899', level: 'Intermediate', val: 72 },
  { name: 'ESP-32',       cat: 'Other',     color: '#10b981', level: 'Intermediate', val: 68 },
  { name: 'Twilio / Cloudinary', cat: 'Other', color: '#38bdf8', level: 'Intermediate', val: 74 },
]

const CATS = [
  { id: 'All',      color: '#7c3aed', icon: '⚡' },
  { id: 'Frontend', color: '#06b6d4', icon: '🎨' },
  { id: 'Backend',  color: '#10b981', icon: '⚙️'  },
  { id: 'Database', color: '#7c3aed', icon: '🗄️' },
  { id: 'Tools',    color: '#f97316', icon: '🔧' },
  { id: 'Data',     color: '#f59e0b', icon: '📊' },
  { id: 'Other',    color: '#ec4899', icon: '✦'  },
]

function SkillCard({ skill, vis, index }) {
  const [barWidth, setBarWidth] = useState(0)

  /* Animate bar in after section is visible */
  useEffect(() => {
    if (!vis) return
    const t = setTimeout(() => setBarWidth(skill.val), 80 + index * 35)
    return () => clearTimeout(t)
  }, [vis, skill.val, index])

  const currentWidth = vis ? barWidth : 0

  return (
    <div
      className={`sk__card reveal ${vis ? 'visible' : ''}`}
      style={{
        '--sc': skill.color,
        transitionDelay: `${0.3 + index * 0.04}s`,
      }}
    >
      <div className="sk__card-glow" />
      <div className="sk__card-header">
        <span className="sk__card-dot" style={{ backgroundColor: skill.color }} />
        <h3 className="sk__card-name">{skill.name}</h3>
        <span
          className="sk__card-level"
          style={{ color: skill.color, borderColor: `${skill.color}40` }}
        >
          {skill.level}
        </span>
      </div>

      <div className="sk__progress-container">
        <div className="sk__progress-track">
          <div
            className="sk__progress-bar"
            style={{
              width: `${currentWidth}%`,
              backgroundColor: skill.color,
              boxShadow: currentWidth > 0 ? `0 0 10px ${skill.color}70` : 'none',
            }}
          />
        </div>
        <span className="sk__progress-pct">{skill.val}%</span>
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const [vis, setVis]           = useState(false)
  const [activeCat, setActiveCat] = useState('All')

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } },
      { threshold: 0.08 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const filteredSkills = activeCat === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.cat === activeCat)

  const activeCatObj = CATS.find(c => c.id === activeCat)

  return (
    <section className="sk section" id="skills" ref={sectionRef}>
      <div className="sk__blob sk__blob--1" />
      <div className="sk__blob sk__blob--2" />

      <div className="container">
        <p className={`section-label ${vis ? 'visible' : ''}`}>Technical Skills</p>
        <h2 className={`section-title ${vis ? 'visible' : ''}`}>
          My <span className="gradient-text">tech universe</span>
        </h2>
        <p className={`sk__sub reveal ${vis ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          {SKILLS.length} technologies across {CATS.length - 1} categories — hover a card to see it glow.
        </p>

        {/* ── Category Filter Tabs ── */}
        <div className={`sk__tabs reveal ${vis ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          {CATS.map(cat => {
            const count = cat.id === 'All' ? SKILLS.length : SKILLS.filter(s => s.cat === cat.id).length
            return (
              <button
                key={cat.id}
                className={`sk__tab-btn hoverable ${activeCat === cat.id ? 'sk__tab-btn--active' : ''}`}
                style={{ '--tc': cat.color }}
                onClick={() => setActiveCat(cat.id)}
              >
                <span className="sk__tab-icon">{cat.icon}</span>
                <span className="sk__tab-label">{cat.id}</span>
                <span className="sk__tab-count">{count}</span>
              </button>
            )
          })}
        </div>

        {/* ── Skills Grid ── */}
        <div
          className="sk__grid-header"
          style={{ '--tc': activeCatObj?.color }}
        >
          <span className="sk__grid-label">
            {activeCatObj?.icon} {activeCat === 'All' ? 'All Technologies' : `${activeCat} Stack`}
          </span>
          <span className="sk__grid-count">{filteredSkills.length} skills</span>
        </div>

        <div className="sk__dashboard-grid">
          {filteredSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} vis={vis} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}