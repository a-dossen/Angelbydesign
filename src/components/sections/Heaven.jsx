import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '../../data/site.js'
import { scrollToId } from '../../lib/scroll.js'
import HeavenScene from '../../scenes/HeavenScene.jsx'

function useCompact() {
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 800px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 800px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return compact
}

export default function Heaven({ reduced }) {
  const pointer = useRef({ x: 0, y: 0 })
  const compact = useCompact()

  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section id="heaven" className="heaven" aria-label="Angel by Design introduction" onPointerMove={onMove}>
      <HeavenScene pointer={pointer} compact={compact} reduced={reduced} />
      <div className="heaven__scrim" />
      <p className="heaven__spine">Digital firmament · {site.year}</p>
      <p className="heaven__float heaven__float--one">People / technology</p>
      <p className="heaven__float heaven__float--two">An intentional practice · 01</p>
      <div className="heaven__content">
        <div className="heaven__top">
          <p className="anno">01 — Digital introduction</p>
          <p className="heaven__owner">
            {site.owner}
            <span>Independent · Worldwide</span>
          </p>
        </div>
        <div className="heaven__bottom">
          <h1 className="heaven__title heaven__title--script" aria-label="Angel by Design">
            <img
              className="heaven__title-mark"
              src="/images/angel-by-design-script.png"
              alt=""
              aria-hidden="true"
            />
          </h1>
          <div className="heaven__meta">
            <p className="heaven__tag">{site.tagline}</p>
            <p>
              I&apos;m Angeline Dossen — a technologist, designer, and creative thinker exploring the
              intersection of technology, human experience, and design.
            </p>
            <div className="heaven__actions">
              <button type="button" className="btn btn--solid" onClick={() => scrollToId('portfolio', reduced)}>
                Explore my work
                <ArrowDown size={14} />
              </button>
              <button type="button" className="btn" onClick={() => scrollToId('about', reduced)}>
                Get to know me
                <ArrowUpRight size={14} />
              </button>
            </div>
            <p className="heaven__signature">Designing at the intersection of people + technology.</p>
          </div>
        </div>
      </div>
      <button type="button" className="heaven__scroll" onClick={() => scrollToId('portfolio', reduced)}>
        Scroll to discover
        <ArrowDown size={13} />
      </button>
    </section>
  )
}
