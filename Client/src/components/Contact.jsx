import { useEffect, useRef, useState } from 'react'
import './Contact.css'

const LINKS = [
  { icon: '✉️', label: 'Email',    val: 'shivam-ug23@nsut.ac.in', href: 'mailto:shivam-ug23@nsut.ac.in' },
  { icon: '📞', label: 'Phone',    val: '+91-7011428622',         href: 'tel:+917011428622' },
  { icon: '💼', label: 'LinkedIn', val: 'linkedin.com/in/shivam-7814872a7', href: 'https://www.linkedin.com/in/shivam-7814872a7/' },
  { icon: '🐙', label: 'GitHub',   val: 'github.com/Shivam17-ai',             href: 'https://github.com/Shivam17-ai' },
  { icon: '💡', label: 'LeetCode', val: 'leetcode.com/u/Chem_Panther_1769',   href: 'https://leetcode.com/u/Chem_Panther_1769/' },
]

export default function Contact() {
  const ref = useRef(null)
  const [vis,       setVis]       = useState(false)
  const [form,      setForm]      = useState({ name: '', email: '', message: '' })
  const [focused,   setFocused]   = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending,   setSending]   = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } },
      { threshold: 0.12 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const setField = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))
  const onFocus  = (k) => setFocused(f => ({ ...f, [k]: true  }))
  const onBlur   = (k) => setFocused(f => ({ ...f, [k]: false }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSubmitted(true) }, 1600)
  }

  return (
    <section className="ct section" id="contact" ref={ref}>
      <div className="ct__blob" />
      <div className="ct__blob2" />

      <div className="container">
        <p className={`section-label ${vis ? 'visible' : ''}`}>Contact</p>
        <h2 className={`section-title ${vis ? 'visible' : ''}`}>
          Let's <span className="gradient-text">work together</span>
        </h2>
        <p className={`ct__sub reveal ${vis ? 'visible' : ''}`}>
          Open to internships, freelance projects, and full-time roles.
          Got an idea or opportunity? Let's talk — I reply within 24 hours.
        </p>

        <div className="ct__grid">

          {/* ── LEFT ── */}
          <div className={`ct__left reveal-left ${vis ? 'visible' : ''}`}>

            {/* Open-to-work card */}
            <div className="ct__status-card">
              <div className="ct__status-glow" />
              <div className="ct__avail">
                <span className="ct__avail-dot" />
                <span>Available for new opportunities</span>
              </div>
              <h3 className="ct__status-title">Open to Work 🚀</h3>
              <p className="ct__status-desc">
                Looking for internships and software engineering roles.
                Passionate about building full-stack, AI-powered
                products that actually ship and scale.
              </p>
              <div className="ct__chips">
                {['Full Stack', 'MERN Stack', 'React Dev', 'Open Source'].map(c => (
                  <span key={c} className="tag">{c}</span>
                ))}
              </div>
            </div>

            {/* Social/contact links */}
            <div className="ct__links">
              {LINKS.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="ct__link hoverable"
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{ '--li': i }}
                >
                  <span className="ct__link-icon">{l.icon}</span>
                  <div className="ct__link-text">
                    <span className="ct__link-label">{l.label}</span>
                    <span className="ct__link-val">{l.val}</span>
                  </div>
                  <svg
                    className="ct__link-arrow"
                    viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2"
                    width="15" height="15"
                  >
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT ── */}
          <div className={`ct__right reveal-right ${vis ? 'visible' : ''}`}>
            <div className="ct__form-card">

              {submitted ? (
                /* Success state */
                <div className="ct__success">
                  <span className="ct__success-icon">🎉</span>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. Shivam will reply within 24 hours.</p>
                  <button
                    className="btn btn-outline hoverable"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({ name: '', email: '', message: '' })
                    }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} noValidate>
                  <p className="ct__form-heading">Send a message</p>

                  {/* Name */}
                  <div className={`ct__fg ${focused.name || form.name ? 'ct__fg--on' : ''}`}>
                    <label className="ct__label" htmlFor="ct-name">Your Name</label>
                    <input
                      id="ct-name"
                      type="text"
                      className="ct__input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={setField('name')}
                      onFocus={() => onFocus('name')}
                      onBlur={() => onBlur('name')}
                      required
                    />
                    <span className="ct__underline" />
                  </div>

                  {/* Email */}
                  <div className={`ct__fg ${focused.email || form.email ? 'ct__fg--on' : ''}`}>
                    <label className="ct__label" htmlFor="ct-email">Email Address</label>
                    <input
                      id="ct-email"
                      type="email"
                      className="ct__input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={setField('email')}
                      onFocus={() => onFocus('email')}
                      onBlur={() => onBlur('email')}
                      required
                    />
                    <span className="ct__underline" />
                  </div>

                  {/* Message */}
                  <div className={`ct__fg ${focused.message || form.message ? 'ct__fg--on' : ''}`}>
                    <label className="ct__label" htmlFor="ct-msg">Message</label>
                    <textarea
                      id="ct-msg"
                      className="ct__input ct__textarea"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      value={form.message}
                      onChange={setField('message')}
                      onFocus={() => onFocus('message')}
                      onBlur={() => onBlur('message')}
                      required
                    />
                    <span className="ct__underline" />
                  </div>

                  <button
                    type="submit"
                    className={`btn btn-primary ct__submit hoverable ${sending ? 'ct__submit--busy' : ''}`}
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <span className="ct__spinner" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                          <line x1="22" y1="2" x2="11" y2="13" />
                          <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}