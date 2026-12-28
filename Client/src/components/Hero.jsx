import { useEffect, useRef, useState } from 'react'
import ParticleCanvas from './ParticleCanvas'
import './Hero.css'

const ROLES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'AI & Backend Builder',
  'React.js Developer',
  'Problem Solver',
]

const SOCIALS = [
  {
    label: 'GitHub', href: 'https://github.com/Shivam17-ai',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>,
  },
  {
    label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam-7814872a7/',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    label: 'LeetCode', href: 'https://leetcode.com/u/Chem_Panther_1769/',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 01.066-.523 2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0013.483 0zm-2.866 12.815a1.38 1.38 0 00-1.38 1.382 1.38 1.38 0 001.38 1.382H20.79a1.38 1.38 0 001.38-1.382 1.38 1.38 0 00-1.38-1.382z"/></svg>,
  },
]

export default function Hero() {
  const [roleIdx,   setRoleIdx]   = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting,  setDeleting]  = useState(false)
  const [glitch,    setGlitch]    = useState(false)
  const timerRef = useRef(null)

  /* Typewriter */
  useEffect(() => {
    const full = ROLES[roleIdx]
    if (!deleting) {
      if (displayed.length < full.length) {
        timerRef.current = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 65)
      } else {
        timerRef.current = setTimeout(() => setDeleting(true), 2400)
      }
    } else {
      if (displayed.length > 0) {
        timerRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 32)
      } else {
        timerRef.current = setTimeout(() => {
          setDeleting(false)
          setRoleIdx((roleIdx + 1) % ROLES.length)
        }, 0)
      }
    }
    return () => clearTimeout(timerRef.current)
  }, [displayed, deleting, roleIdx])

  /* Glitch burst every 5s */
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 420)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="hero">
      <ParticleCanvas />
      <div className="hero__grid" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="container">
        <div className="hero__layout">

          {/* ── LEFT CONTENT ── */}
          <div className="hero__copy">
            <div className="hero__badge">
              <span className="hero__badge-dot" />
              Available for internships & projects
            </div>

            <div className={`hero__name-wrap ${glitch ? 'hero__name-wrap--glitch' : ''}`}>
              <h1 className="hero__name" data-text="Shivam">Shivam</h1>
            </div>

            <p className="hero__title">
              I'm a&nbsp;
              <span className="hero__typed">
                {displayed}<span className="hero__caret" />
              </span>
            </p>

            <p className="hero__desc">
              B.Tech CSE student at{' '}
              <span className="hero__hl">NSUT Delhi</span> building
              full-stack web apps, AI-powered platforms, and blockchain
              systems that actually ship.
            </p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn-primary hoverable">
                View Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
              </a>
              <a href="mailto:shivam-ug23@nsut.ac.in" className="btn btn-outline hoverable">
                Get In Touch
              </a>
            </div>

            <div className="hero__socials">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                   className="hero__social hoverable" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
              <span className="hero__social-divider" />
              <span className="hero__social-text">shivam-ug23@nsut.ac.in</span>
            </div>
          </div>

          {/* ── RIGHT VISUAL ── */}
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__avatar-scene">
              <div className="hero__ring hero__ring--1" />
              <div className="hero__ring hero__ring--2" />
              <div className="hero__ring hero__ring--3" />
              <div className="hero__blob" />

              <div className="hero__avatar">
                <div className="hero__avatar-inner">
                  <span className="hero__initial">S</span>
                </div>
                <div className="hero__avatar-glow" />
              </div>

              {/* Floating pills */}
              <div className="hero__pill hero__pill--1">⚡ React.js</div>
              <div className="hero__pill hero__pill--2">🟢 Node.js</div>
              <div className="hero__pill hero__pill--3">🍃 MongoDB</div>
              <div className="hero__pill hero__pill--4">🐳 Docker & Redis</div>
              <div className="hero__pill hero__pill--5">⛓ Blockchain</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>scroll</span>
      </div>
    </section>
  )
}