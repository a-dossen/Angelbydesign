import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !ring.current || !dot.current) return undefined
    document.body.classList.add('has-cursor')
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let frame = 0

    const place = (node, px, py) => {
      node.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`
    }

    place(ring.current, rx, ry)
    place(dot.current, x, y)

    const move = (event) => {
      x = event.clientX
      y = event.clientY
      place(dot.current, x, y)
      if (!frame) frame = requestAnimationFrame(loop)
    }

    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      place(ring.current, rx, ry)
      if (Math.hypot(x - rx, y - ry) > 0.25) frame = requestAnimationFrame(loop)
      else frame = 0
    }

    const over = (event) => {
      const hot = event.target instanceof Element && event.target.closest('a, button, input, textarea, label')
      document.body.classList.toggle('is-hot', Boolean(hot))
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.body.classList.remove('has-cursor', 'is-hot')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
