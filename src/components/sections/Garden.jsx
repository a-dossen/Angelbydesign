import { useRef, useState } from 'react'
import { ArrowUp, Mail } from 'lucide-react'
import { nav, site } from '../../data/site.js'
import { scrollToId } from '../../lib/scroll.js'
import GardenScene from '../../scenes/GardenScene.jsx'

export default function Garden({ reduced }) {
  const pointer = useRef({ x: 0, y: 0 })
  const ripple = useRef(0)
  const [revealed, setRevealed] = useState(false)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function onSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !message) {
      setStatus('Add your name, email, and a note.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('That email needs a clearer shape.')
      return
    }
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`
    window.location.href = href
    setStatus('Opening your mail app with the note.')
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setStatus('Email copied.')
    } catch {
      setStatus(site.email)
    }
  }

  function rippleWater() {
    ripple.current += 1
  }

  return (
    <section id="garden" className="garden" aria-labelledby="contact-title" onPointerMove={onMove}>
      <GardenScene pointer={pointer} ripple={ripple} reduced={reduced} />
      <div className="garden__scrim" />
      {!reduced && (
        <div className="garden__feathers" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <span className="garden__feather" key={index} />
          ))}
        </div>
      )}
      <div className="garden__content wrap">
        <h2 id="contact-title" className="sr">Connect with me</h2>
        <div className="garden__eyebrow">
          <p className="anno">06 — The garden / Closing credits</p>
          <p className="anno">{site.location}</p>
        </div>

        <button
          id="connect"
          type="button"
          className="garden__water-trigger"
          aria-label="Connect with me"
          aria-expanded={revealed}
          aria-controls="garden-contact-options"
          onPointerEnter={rippleWater}
          onFocus={rippleWater}
          onClick={() => {
            rippleWater()
            setRevealed((value) => !value)
          }}
        >
          <img src="/images/envelope-wings.png" alt="" aria-hidden="true" />
          <span className="garden__envelope-label" aria-hidden="true">CONNECT WITH ME</span>
          <span className="sr">{revealed ? 'Hide contact options' : 'Reveal contact options'}</span>
        </button>

        <p className="garden__closing-line">Until our paths cross again.</p>
        {!revealed && (
          <p className="garden__interaction-hint">Wander through the grass · tap a flower to release petals</p>
        )}

        <div id="garden-contact-options" className="garden__contact-panel" hidden={!revealed}>
          <p className="anno">For a new idea, a question, or a hello</p>
          <nav className="garden__socials" aria-label="Connect with Angeline">
            <a className="garden__email" href={`mailto:${site.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>
                Email <small>{site.email}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={site.resume}
              download="Angeline-Dossen-Resume.pdf"
              aria-label="Download Angeline Dossen's resume as a PDF"
            >
              Resume <span aria-hidden="true">↓</span>
            </a>
          </nav>
          <details className="garden__message">
            <summary>
              Prefer to compose a longer note?
              <span aria-hidden="true">+</span>
            </summary>
            <form id="contact" className="contact" onSubmit={onSubmit}>
              <p className="anno">Correspondence</p>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Note
                <textarea name="message" rows="4" required />
              </label>
              <div className="contact__row">
                <button type="submit" className="btn btn--solid">
                  <Mail size={14} aria-hidden="true" />
                  Send a note
                </button>
                <button type="button" className="btn" onClick={copyEmail}>
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
              <p className="contact__status" role="status">
                {status || site.email}
              </p>
            </form>
          </details>
        </div>

        <footer className="garden__footer">
          <div className="garden__signature">
            <p>ANGEL BY DESIGN</p>
            <span>{site.tagline}</span>
          </div>
          <nav className="garden__sitemap" aria-label="Explore the portfolio">
            {nav.slice(0, -1).map((item) => (
              <button key={item.id} type="button" onClick={() => scrollToId(item.id, reduced)}>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="garden__credits">
            <small>© {site.year} {site.owner}</small>
            <small>Design &amp; development by {site.owner}</small>
            <button type="button" className="btn" onClick={() => scrollToId('heaven', reduced)}>
              <ArrowUp size={14} aria-hidden="true" />
              Return to the beginning
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}
