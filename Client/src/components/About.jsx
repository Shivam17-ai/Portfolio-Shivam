import { useEffect, useRef, useState } from 'react'
import './About.css'

const STATS = [
  { value: 4,    suffix: '+', label: 'Projects Shipped' },
  { value: 7.75, suffix: '',  label: 'CGPA at NSUT'     },
  { value: 2,    suffix: '',  label: 'Internships'      },
  { value: 3,    suffix: '+', label: 'Years of Coding'  },
]

function AnimatedNum({ value, suffix, run }) {
  const [display, setDisplay] = useState(0)
  const isFloat = value % 1 !== 0

  useEffect(() => {
    if (!run) return
    const steps    = 55
    const duration = 1600
    const inc      = value / steps
    let cur        = 0
    const id = setInterval(() => {
      cur += inc
      if (cur >= value) { setDisplay(value); clearInterval(id) }
      else setDisplay(isFloat ? parseFloat(cur.toFixed(2)) : Math.floor(cur))
    }, duration / steps)
    return () => clearInterval(id)
  }, [run, value, isFloat])

  return <>{isFloat ? display.toFixed(2) : display}{suffix}</>
}

export default function About() {
  const ref  = useRef(null)
  const [vis, setVis]   = useState(false)
  const [run, setRun]   = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVis(true)
        setTimeout(() => setRun(true), 500)
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="about__blob" />
      <div className="container">
        <div className="about__grid">

          {/* LEFT */}
          <div className="about__left">
            <p className={`section-label ${vis ? 'visible' : ''}`}>About Me</p>
            <h2 className={`section-title ${vis ? 'visible' : ''}`}>
              Coding with purpose,<br />
              <span className="gradient-text">building with passion</span>
            </h2>

            {[
              <>I'm <strong>Shivam</strong>, a B.Tech Computer Science student at <strong>Netaji Subhas University of Technology, Delhi</strong> (Class of 2027), deeply passionate about full‑stack engineering and systems that scale.</>,
              <>I've shipped AI-powered platforms like <strong>CareerPilot360</strong> and <strong>MedConnect360</strong>, full-stack sales dashboards, and a decentralised EVM voting system — always focused on clean code, real-time performance, and production-ready architecture.</>,
              <>Beyond code, I served as <strong>Internal Affairs Head</strong> at <strong>Ashwamedh Society</strong> (NSUT's dramatic society) — building leadership, event coordination, and team collaboration skills that translate directly into engineering teams.</>,
            ].map((text, i) => (
              <p key={i}
                 className={`about__text reveal ${vis ? 'visible' : ''}`}
                 style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                {text}
              </p>
            ))}

            <div className={`about__ctas reveal ${vis ? 'visible' : ''}`} style={{ transitionDelay: '0.55s' }}>
              <a href="mailto:shivam-ug23@nsut.ac.in" className="btn btn-primary hoverable">
                Let's Connect ✦
              </a>
              <a href="mailto:shivam-ug23@nsut.ac.in" className="btn btn-outline hoverable">
                shivam-ug23@nsut.ac.in
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="about__right">
            {/* Stats */}
            <div className={`about__stats reveal-right ${vis ? 'visible' : ''}`}>
              {STATS.map((s, i) => (
                <div key={s.label}
                     className="about__stat hoverable"
                     style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="about__stat-shine" />
                  <span className="about__stat-num">
                    <AnimatedNum value={s.value} suffix={s.suffix} run={run} />
                  </span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Code card */}
            <div className={`about__code-card reveal-right ${vis ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
              <div className="code-card__bar">
                <span className="code-card__dot code-card__dot--r" />
                <span className="code-card__dot code-card__dot--y" />
                <span className="code-card__dot code-card__dot--g" />
                <span className="code-card__filename">shivam.profile.js</span>
              </div>
              <div className="code-card__body">
                <div className="cl"><span className="ck">const</span> <span className="cv">me</span> <span className="co">=</span> {'{'}</div>
                <div className="cl ci"><span className="cpk">name</span><span className="co">:</span> <span className="cs">"Shivam"</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">degree</span><span className="co">:</span> <span className="cs">"B.Tech CSE"</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">university</span><span className="co">:</span> <span className="cs">"NSUT Delhi"</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">cgpa</span><span className="co">:</span> <span className="cn">7.75</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">stack</span><span className="co">:</span> <span className="cs">"MERN"</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">location</span><span className="co">:</span> <span className="cs">"Delhi, India 🇮🇳"</span><span className="co">,</span></div>
                <div className="cl ci"><span className="cpk">openToWork</span><span className="co">:</span> <span className="cb">true</span> <span className="cm">// always 🚀</span></div>
                <div className="cl">{'}'}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}