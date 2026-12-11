import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../../data/site.js'
import { scrollToId } from '../../lib/scroll.js'

export default function Navigation({ active, reduced, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  function go(id) {
    setOpen(false)
    if (open) toggleRef.current?.focus()
    onNavigate(id)
    scrollToId(id, reduced)
  }

  return (
    <header className={`nav ${scrolled ? 'is-on' : ''}`}>
      <button
        type="button"
        className="nav__mark"
        aria-label="Angel by Design — return to the top"
        onClick={() => go('heaven')}
      >
        <img src="/images/angel-by-design-mark.png" alt="" />
      </button>
      <nav className="nav__links" aria-label="Primary">
        {nav.map((item) => (
          <button
            key={item.id}
            type="button"
            className="nav__link"
            aria-current={active === item.id ? 'true' : undefined}
            onClick={() => go(item.id)}
          >
            <span>{item.index}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <p className="nav__index">{nav.find((item) => item.id === active)?.index} / 06</p>
      <button
        ref={toggleRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
        <span>{open ? 'Close' : 'Menu'}</span>
      </button>
      <div id="site-menu" className={`menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <p className="anno">Realms</p>
        {nav.map((item) => (
          <button key={item.id} type="button" onClick={() => go(item.id)}>
            <em>{item.index}</em>
            {item.label}
          </button>
        ))}
      </div>
    </header>
  )
}
