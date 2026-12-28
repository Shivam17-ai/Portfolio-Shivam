import { useEffect, useRef, useState } from 'react'
import './Timeline.css'

const ITEMS = [
  {
    type: 'exp',
    icon: '💼', color: '#06b6d4',
    title: 'Full Stack Intern',
    org:   'D.K. PHARMA',
    period:'May 2026 – July 2026',
    badge: 'Internship',
    desc:  'Developed and optimized full-stack internal sales dashboards using React.js and Node.js to track regional performance metrics. Designed responsive data visualization widgets, multi-column filtering tables, and secure RESTful APIs integrated with SQL databases.',
    tags:  ['JavaScript', 'React.js', 'Node.js', 'SQL', 'REST APIs'],
  },
  {
    type: 'edu',
    icon: '🎓', color: '#7c3aed',
    title: 'B.Tech — Computer Science & Engineering',
    org:   'Netaji Subhas University of Technology, Delhi',
    period:'2023 – 2027',
    badge: 'CGPA: 7.75',
    desc:  'Pursuing B.Tech CSE with focus on full-stack engineering, AI-powered platforms, data structures, algorithms, and blockchain. Active cultural leader on campus.',
    tags:  ['CGPA 7.75', 'CSE', 'Delhi', '2027'],
  },
  {
    type: 'exp',
    icon: '🌐', color: '#10b981',
    title: 'Web Developer Intern',
    org:   'PRJ CARE Foundation NGO',
    period:'May 2024 – July 2024',
    badge: 'Internship',
    desc:  'Developed and launched an NGO website using HTML, CSS, and JavaScript. Applied UI/UX principles for clean design and intuitive navigation, collaborated with content teams, and deployed via Netlify with responsive design across all devices.',
    tags:  ['HTML', 'CSS', 'JavaScript', 'Netlify', 'UI/UX'],
  },
  {
    type: 'exp',
    icon: '🎭', color: '#ec4899',
    title: 'Internal Affairs Head',
    org:   'Ashwamedh Society — Dramatic Society of NSUT',
    period:'2023 – Present',
    badge: 'Position of Responsibility',
    desc:  "Managed and coordinated internal activities and events for Ashwamedh, the dramatic society of NSUT. Ensured smooth collaboration among members, handled organisational responsibilities, and represented the society in cultural events and festivals.",
    tags:  ['Leadership', 'Event Management', 'Collaboration', 'Cultural'],
  },
  {
    type: 'edu',
    icon: '📖', color: '#3b82f6',
    title: 'CBSE — Class XII',
    org:   'Shanti Gyan Niketan Sr. Sec School, Delhi',
    period:'2022',
    badge: '76.6%',
    desc:  'Completed senior secondary education with Science stream — Physics, Chemistry, Mathematics, Computer Science.',
    tags:  ['76.6%', 'CBSE', 'Delhi'],
  },
  {
    type: 'edu',
    icon: '📚', color: '#f59e0b',
    title: 'CBSE — Class X',
    org:   'Shanti Gyan Niketan Sr. Sec School, Delhi',
    period:'2020',
    badge: '86.8%',
    desc:  'Completed secondary education with strong academic performance across all subjects.',
    tags:  ['86.8%', 'CBSE', 'Delhi'],
  },
]

function TItem({ item, idx, vis }) {
  const isLeft = idx % 2 === 0
  return (
    <div
      className={`tl__item ${isLeft ? 'tl__item--left' : 'tl__item--right'} ${vis ? 'tl__item--vis' : ''}`}
      style={{ '--td': `${idx * 0.16}s` }}
    >
      {/* Centre dot */}
      <div className="tl__node">
        <div className="tl__dot" style={{ background: item.color, boxShadow: `0 0 16px ${item.color}88` }}>
          <span>{item.icon}</span>
        </div>
        <div className="tl__pulse" style={{ borderColor: item.color }} />
      </div>

      {/* Card */}
      <div className="tl__card hoverable">
        <div className="tl__card-glow" style={{ '--gc': item.color }} />

        <div className="tl__card-top">
          <span className="tl__type" style={{ color: item.color, background: `${item.color}18`, borderColor: `${item.color}40` }}>
            {item.type === 'edu' ? '🎓 Education' : '💼 Experience'}
          </span>
          <span className="tl__period">{item.period}</span>
        </div>

        <h3 className="tl__title">{item.title}</h3>
        <p className="tl__org">{item.org}</p>
        <p className="tl__badge" style={{ color: item.color }}>{item.badge}</p>
        <p className="tl__desc">{item.desc}</p>

        <div className="tl__tags">
          {item.tags.map((t, i) => (
            <span key={`${t}-${i}`} className="tl__tag" style={{ '--tc': item.color }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Timeline() {
  const ref     = useRef(null)
  const lineRef = useRef(null)
  const [vis, setVis] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect() }
    }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="tl section" id="timeline" ref={ref}>
      <div className="tl__blob" />
      <div className="container">
        <p className={`section-label ${vis ? 'visible' : ''}`}>My Journey</p>
        <h2 className={`section-title ${vis ? 'visible' : ''}`}>
          Education &amp; <span className="gradient-text">Experience</span>
        </h2>

        <div className="tl__wrap">
          <div className={`tl__spine ${vis ? 'tl__spine--drawn' : ''}`} ref={lineRef} />
          <div className="tl__items">
            {ITEMS.map((item, i) => (
              <TItem key={i} item={item} idx={i} vis={vis} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}