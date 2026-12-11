import { useEffect, useRef, useState } from 'react'
import { pigments } from '../../data/playground.js'
import OrbitScene from '../../scenes/OrbitScene.jsx'

export function Starwriting({ reduced }) {
  const canvasRef = useRef(null)
  const stars = useRef([])
  const drawing = useRef(false)
  const drawRef = useRef(() => {})
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    let frame = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const draw = (time = 0) => {
      const rect = canvas.getBoundingClientRect()
      context.clearRect(0, 0, rect.width, rect.height)
      const points = stars.current
      context.lineWidth = 1
      context.strokeStyle = '#BFC1C8'
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = points[i].x - points[j].x
          const dy = points[i].y - points[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            context.globalAlpha = 1 - dist / 130
            context.beginPath()
            context.moveTo(points[i].x, points[i].y)
            context.lineTo(points[j].x, points[j].y)
            context.stroke()
          }
        }
      }
      points.forEach((star) => {
        context.globalAlpha = reduced ? 0.9 : 0.7 + Math.sin(time * 0.001 + star.phase) * 0.25
        context.fillStyle = star.color
        context.beginPath()
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    drawRef.current = draw
    if (reduced) draw()
    else frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      drawRef.current = () => {}
    }
  }, [reduced])

  function add(x, y, burst = false) {
    stars.current.push({
      x,
      y,
      r: burst ? 3.4 : 1.2 + Math.random() * 1.4,
      color: Math.random() > 0.55 ? '#F1F0ED' : '#A7C5D8',
      phase: Math.random() * Math.PI * 2,
    })
    if (stars.current.length > 160) stars.current.shift()
    if (stars.current.length >= 8) setRevealed(true)
    if (reduced) drawRef.current()
  }

  function localPoint(event) {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  return (
    <div className="signal">
      <canvas
        ref={canvasRef}
        aria-label="Interactive star field. Drag to draw a constellation, or use Drop a star."
        onPointerDown={(event) => {
          drawing.current = true
          event.currentTarget.setPointerCapture(event.pointerId)
          const point = localPoint(event)
          add(point.x, point.y, true)
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return
          const point = localPoint(event)
          add(point.x, point.y)
        }}
        onPointerUp={() => {
          drawing.current = false
        }}
        onPointerCancel={() => {
          drawing.current = false
        }}
        onPointerLeave={() => {
          drawing.current = false
        }}
      />
      <div className="signal__bar">
        <p className="signal__hint" aria-live="polite">
          {revealed ? 'A small truth: wonder is a way of paying attention.' : 'A constellation remembers its eighth spark.'}
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            const rect = canvasRef.current.getBoundingClientRect()
            add(rect.width * (0.18 + Math.random() * 0.64), rect.height * (0.18 + Math.random() * 0.64), true)
          }}
        >
          Drop a star
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            stars.current = []
            setRevealed(false)
          }}
        >
          Clear sky
        </button>
      </div>
    </div>
  )
}

export function Pigment() {
  const [card, setCard] = useState(pigments[1])
  const [ink, setInk] = useState(pigments[4])
  const [worn, setWorn] = useState('Muted lavender')

  function wear(swatch) {
    setWorn(swatch.name)
    document.documentElement.style.setProperty('--signal', swatch.hex)
  }

  function reset() {
    setWorn('Muted lavender')
    setCard(pigments[1])
    setInk(pigments[4])
    document.documentElement.style.removeProperty('--signal')
  }

  const darkCard = card.hex === '#09090C' || card.hex === '#17171C'

  return (
    <div className="pigment">
      <article className="pigment__card" style={{ background: card.hex, color: darkCard ? '#F1F0ED' : '#09090C' }}>
        <p className="anno" style={{ color: 'inherit' }}>
          Editorial card
        </p>
        <h3 style={{ color: ink.hex === card.hex ? (darkCard ? '#F1F0ED' : '#17171C') : ink.hex }}>Angel by Design</h3>
        <p>A metal sentence, set on {card.name.toLowerCase()}.</p>
      </article>
      <div>
        <p className="anno">Ground</p>
        <div className="swatches">
          {pigments.map((swatch) => (
            <button
              key={`card-${swatch.id}`}
              type="button"
              style={{ background: swatch.hex }}
              aria-label={`Card color ${swatch.name}`}
              aria-pressed={card.id === swatch.id}
              onClick={() => setCard(swatch)}
            />
          ))}
        </div>
        <p className="anno">Ink</p>
        <div className="swatches">
          {pigments.map((swatch) => (
            <button
              key={`ink-${swatch.id}`}
              type="button"
              style={{ background: swatch.hex }}
              aria-label={`Ink color ${swatch.name}`}
              aria-pressed={ink.id === swatch.id}
              onClick={() => setInk(swatch)}
            />
          ))}
        </div>
        <div className="pigment__actions">
          <button type="button" className="btn" onClick={() => wear(card)}>
            Wear {card.name}
          </button>
          <button type="button" className="btn" onClick={reset}>
            Reset signal
          </button>
        </div>
        <p className="pigment__note">Signal now wearing {worn}. It tints the active marks across the site.</p>
      </div>
    </div>
  )
}

export function HaloBench({ reduced }) {
  const drag = useRef(0)
  const lastX = useRef(null)
  const [speed, setSpeed] = useState(0.8)
  const [tilt, setTilt] = useState(0.25)
  const [color, setColor] = useState('#A7C5D8')

  return (
    <div className="bench">
      <div
        className="bench__stage"
        onPointerDown={(event) => {
          lastX.current = event.clientX
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (lastX.current == null) return
          drag.current += (event.clientX - lastX.current) * 0.006
          lastX.current = event.clientX
        }}
        onPointerUp={() => {
          lastX.current = null
        }}
      >
        <OrbitScene color={color} speed={speed} tilt={tilt} drag={drag} reduced={reduced} />
      </div>
      <div className="bench__controls">
        <label>
          Spin
          <input
            type="range"
            min="0"
            max="2.4"
            step="0.05"
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          />
        </label>
        <label>
          Tilt
          <input
            type="range"
            min="-0.6"
            max="0.8"
            step="0.02"
            value={tilt}
            onChange={(event) => setTilt(Number(event.target.value))}
          />
        </label>
        <label>
          Light
          <input type="color" value={color} aria-label="Halo color" onChange={(event) => setColor(event.target.value)} />
        </label>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setSpeed(0.8)
            setTilt(0.25)
            setColor('#A7C5D8')
            drag.current = 0
          }}
        >
          Reset halo
        </button>
      </div>
    </div>
  )
}

export function TypeTension() {
  const [tracking, setTracking] = useState(-4)
  const [italic, setItalic] = useState(true)
  const [weight, setWeight] = useState(500)

  return (
    <div className="type-lab">
      <p
        className="type-lab__word"
        style={{
          letterSpacing: `${tracking / 100}em`,
          fontStyle: italic ? 'italic' : 'normal',
          fontWeight: weight,
        }}
      >
        Angel
      </p>
      <div className="type-lab__controls">
        <label>
          Tracking {tracking}
          <input
            type="range"
            min="-8"
            max="18"
            step="1"
            value={tracking}
            onChange={(event) => setTracking(Number(event.target.value))}
          />
        </label>
        <label>
          Weight {weight}
          <input
            type="range"
            min="400"
            max="600"
            step="100"
            value={weight}
            onChange={(event) => setWeight(Number(event.target.value))}
          />
        </label>
        <button type="button" className="btn" aria-pressed={italic} onClick={() => setItalic((value) => !value)}>
          {italic ? 'Italic on' : 'Italic off'}
        </button>
      </div>
    </div>
  )
}

const promptSeeds = [
  { mood: 'Electric', subject: 'a paper moonflower', place: 'a midnight observatory', material: 'iridescent glass', color: '#f1a2c2' },
  { mood: 'Quiet', subject: 'a tiny weather machine', place: 'a room beneath the sea', material: 'brushed silver', color: '#9bcbcf' },
  { mood: 'Otherworldly', subject: 'a constellation in bloom', place: 'an overgrown satellite', material: 'soft neon', color: '#bea5ec' },
  { mood: 'Playful', subject: 'a cloud with a secret', place: 'a floating greenhouse', material: 'candy-colored chrome', color: '#e8b866' },
]

export function PromptBloom() {
  const [seedIndex, setSeedIndex] = useState(0)
  const seed = promptSeeds[seedIndex]
  const prompt = `${seed.mood} study: ${seed.subject}, drifting through ${seed.place}, rendered in ${seed.material}.`

  function remix() {
    setSeedIndex((index) => (index + 1) % promptSeeds.length)
  }

  return (
    <div className="prompt-bloom">
      <div className="prompt-bloom__visual" style={{ '--bloom-accent': seed.color }}>
        <div className="prompt-bloom__orbit prompt-bloom__orbit--one" />
        <div className="prompt-bloom__orbit prompt-bloom__orbit--two" />
        <div className="prompt-bloom__object" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="prompt-bloom__coordinate">SEED / 0{seedIndex + 1}</span>
        <span className="prompt-bloom__caption">PREVIEW / CODE-GENERATED</span>
      </div>
      <div className="prompt-bloom__prompt">
        <p className="anno">AI IMAGE-PROMPT STUDY</p>
        <p className="prompt-bloom__sentence" aria-live="polite">{prompt}</p>
        <button type="button" className="btn prompt-bloom__button" onClick={remix}>
          Remix the ingredients <span aria-hidden="true">↗</span>
        </button>
        <p className="prompt-bloom__note">
          A prompt-composition sketch. The preview is generated with CSS; no AI model or external service is connected.
        </p>
      </div>
    </div>
  )
}
