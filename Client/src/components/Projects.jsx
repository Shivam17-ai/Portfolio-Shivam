import { useEffect, useRef, useState } from 'react'
import './Projects.css'

const PROJECTS = [
  {
    id: 1, featured: true,
    emoji: '🤖', color: '#7c3aed',
    title: 'CareerPilot-AI (CareerPilot360)',
    sub: 'AI Interview Prep Platform',
    desc: 'Integrated AI-powered career preparation platform delivering resume analysis, ATS scoring, AI-driven interviews, job prediction, DSA practice, and personalized career guidance. Architected an isolated compiler server supporting C++, Java, and Python.',
    tags: ['React.js', 'Node.js', 'Groq AI', 'Docker', 'Redis', 'Firebase Auth', 'Firestore', 'Vercel', 'Render'],
    bullets: [
      'Groq AI for resume analysis, ATS scoring & mock interviews',
      'Isolated C++/Java/Python compiler with Docker & Redis queues',
      'Real-time code verdict evaluation via Firebase',
      'Frontend on Vercel, backend on Render',
    ],
    github: 'https://github.com/Shivam17-ai',
    live: '#',
  },
  {
    id: 2, featured: true,
    emoji: '🏥', color: '#06b6d4',
    title: 'MedConnect360 (MC360)',
    sub: 'Complete Healthcare Platform',
    desc: 'Full-stack AI-powered healthcare platform with REST APIs covering appointments, telemedicine, prescriptions, health analytics, and emergency SOS with live queue management and emergency broadcasting.',
    tags: ['React.js', 'Node.js', 'Groq AI', 'Socket.IO', 'Firebase', 'Cloudinary', 'Twilio', 'REST API'],
    bullets: [
      'Groq AI symptom analysis & report summarization',
      'Drug interaction checking & personalized diet planning',
      'Live queue management & SOS via Socket.IO & Twilio',
      'Full telemedicine, appointments & prescriptions flow',
    ],
    github: 'https://github.com/Shivam17-ai',
    live: '#',
  },
  {
    id: 3, featured: false,
    emoji: '🗳️', color: '#f59e0b',
    title: 'Decentralised EVM',
    sub: 'Biometric Voting System (Team Project)',
    desc: 'A 3-tier voting system using ESP-32, Node.js, and EVM Blockchain to ensure end-to-end data integrity. Engineered nested RSA encryption and biometric verification with a 3-database sequential storage model.',
    tags: ['ESP-32', 'Node.js', 'EVM Blockchain', 'RSA Encryption', 'Biometrics'],
    bullets: [
      '3-tier architecture: ESP-32, Node.js & EVM Blockchain',
      'Nested RSA encryption + biometric verification',
      '3-database sequential storage for tamper-proof audit trails',
      'Double-decryption & cross-referencing to prevent duplicate votes',
    ],
    github: 'https://github.com/Shivam17-ai',
    live: null,
  },
  {
    id: 4, featured: false,
    emoji: '🌱', color: '#10b981',
    title: 'PRJ CARE NGO Website',
    sub: 'NGO Internship — May–Jul 2024',
    desc: 'Developed and launched a responsive NGO website using HTML, CSS, and JavaScript. Applied UI/UX principles for clean design and intuitive navigation, collaborated with content teams, and deployed via Netlify.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Netlify', 'UI/UX'],
    bullets: [
      'Clean UI/UX with intuitive navigation',
      'Responsive across all device types',
      'Collaborated with content teams & deployed via Netlify',
    ],
    github: 'https://github.com/Shivam17-ai',
    live: '#',
  },
]

function Card({ p, idx, vis }) {
  const cardRef = useRef(null)

  const onMove = (e) => {
    const el   = cardRef.current
    if (!el) return
    const r  = el.getBoundingClientRect()
    const rx = ((e.clientY - r.top)  / r.height - 0.5) * -14
    const ry = ((e.clientX - r.left) / r.width  - 0.5) * 14
    el.style.transition = 'transform 0.08s'
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`
  }
  const onLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transition = 'transform 0.55s var(--ease-out)'
    el.style.transform  = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)'
  }

  return (
    <article
      ref={cardRef}
      className={`pc reveal ${vis ? 'visible' : ''} ${p.featured ? 'pc--featured' : ''}`}
      style={{ transitionDelay: `${idx * 0.09}s`, '--pc': p.color }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* animated top line */}
      <div className="pc__line" />
      {/* shimmer */}
      <div className="pc__shimmer" />
      {/* glow backdrop */}
      <div className="pc__glow" />

      {p.featured && <div className="pc__badge">Featured ✦</div>}

      <header className="pc__head">
        <div className="pc__icon" style={{ background: `${p.color}18`, border: `1px solid ${p.color}35` }}>
          {p.emoji}
        </div>
        <div className="pc__actions">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="pc__btn hoverable" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="pc__btn hoverable" aria-label="Live">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          )}
        </div>
      </header>

      <div className="pc__body">
        <h3 className="pc__title">{p.title}</h3>
        <p className="pc__sub" style={{ color: p.color }}>{p.sub}</p>
        <p className="pc__desc">{p.desc}</p>
        <ul className="pc__bullets">
          {p.bullets.map(b => (
            <li key={b}>
              <span className="pc__bullet-dot" style={{ background: p.color }} />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <footer className="pc__foot">
        {p.tags.map(t => (
          <span key={t} className="pc__tag">{t}</span>
        ))}
      </footer>
    </article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect() }
    }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="projects section" id="projects" ref={ref}>
      <div className="projects__blob" />
      <div className="container">
        <p className={`section-label ${vis ? 'visible' : ''}`}>Projects</p>
        <h2 className={`section-title ${vis ? 'visible' : ''}`}>
          Things I've <span className="gradient-text">shipped</span>
        </h2>
        <p className={`projects__sub reveal ${vis ? 'visible' : ''}`}>
          Full-stack apps, AI tools, blockchain systems, and everything in between.
          Click the icons to explore the code or live demos.
        </p>
        <div className="projects__grid">
          {PROJECTS.map((p, i) => <Card key={p.id} p={p} idx={i} vis={vis} />)}
        </div>
      </div>
    </section>
  )
}