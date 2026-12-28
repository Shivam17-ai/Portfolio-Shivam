import { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'About',      id: 'about'    },
  { label: 'Skills',     id: 'skills'   },
  { label: 'Projects',   id: 'projects' },
  { label: 'Journey',    id: 'timeline' },
  { label: 'Contact',    id: 'contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active,   setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const goTo = (id) => {
    setActive(id)
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        {/* Logo */}
        <button className="nav__logo hoverable" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="nav__bracket">&lt;</span>
          <span className="nav__s">S</span>
          <span className="nav__bracket">/&gt;</span>
        </button>

        {/* Desktop links */}
        <nav className="nav__links" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              className={`nav__link hoverable ${active === id ? 'nav__link--active' : ''}`}
              onClick={() => goTo(id)}
            >
              {label}
              <span className="nav__link-underline" />
            </button>
          ))}
        </nav>

        {/* CTA */}
        <a href="mailto:shivam-ug23@nsut.ac.in" className="nav__cta hoverable btn btn-outline">
          Hire Me ✦
        </a>

        {/* Hamburger */}
        <button
          className={`nav__burger ${menuOpen ? 'nav__burger--open' : ''} hoverable`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`nav__mobile ${menuOpen ? 'nav__mobile--open' : ''}`} aria-hidden={!menuOpen}>
        <div className="nav__mobile-inner">
          {NAV_LINKS.map(({ label, id }, i) => (
            <button
              key={id}
              className="nav__mobile-link hoverable"
              style={{ '--mi': i }}
              onClick={() => goTo(id)}
            >
              <span className="nav__mobile-num">0{i + 1}.</span>
              {label}
            </button>
          ))}
          <a href="mailto:shivam-ug23@nsut.ac.in" className="nav__mobile-cta btn btn-primary hoverable">
            Hire Me ✦
          </a>
        </div>
      </div>
    </header>
  )
}