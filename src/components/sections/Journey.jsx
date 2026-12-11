import { useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../../data/projects.js'

gsap.registerPlugin(ScrollTrigger)

const stageNames = [
  { id: 'research', label: 'Research' },
  { id: 'ideation', label: 'Ideation' },
  { id: 'prototype', label: 'Prototype' },
  { id: 'impact', label: 'Impact' },
]

function PhaseVisual({ phase, project }) {
  return (
    <div className={`visual visual--${phase.id}`}>
      <span className="visual__index">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
      <ul>
        {phase.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Journey({ studyId, reduced, onSelect }) {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)
  const labelRef = useRef(null)
  const project = projects.find((item) => item.id === studyId) ?? projects[0]
  const phases = stageNames
    .filter((stage) => project.stages[stage.id].length > 0)
    .map((stage) => {
      const blocks = project.stages[stage.id]
      const textBlocks = blocks.filter((block) => block.type === 'text')
      return {
        ...stage,
        kicker: project.category,
        title: textBlocks[0]?.heading ?? stage.label,
        body: textBlocks.map((block) => block.body).join(' ') || project.summary,
        notes: blocks.map((block) => block.heading ?? block.title ?? block.label ?? stage.label),
      }
    })

  function moveTab(event, index) {
    let nextIndex = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % projects.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + projects.length) % projects.length
    } else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = projects.length - 1
    else return

    event.preventDefault()
    const nextProject = projects[nextIndex]
    onSelect(nextProject.id)
    document.getElementById(`journey-tab-${nextProject.id}`)?.focus()
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const apply = () => viewport.style.setProperty('--phase', `${viewport.clientWidth}px`)
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [studyId])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(min-width: 900px)', () => {
        gsap.to(track, {
          x: () => -(track.scrollWidth - section.clientWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(track.scrollWidth - section.clientWidth, 1)}`,
            pin: true,
            scrub: reduced ? 0 : 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const count = track.children.length
              const index = Math.min(count - 1, Math.round(self.progress * (count - 1)))
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
              if (labelRef.current) {
                labelRef.current.textContent = track.children[index]?.dataset.label ?? ''
              }
              section.querySelectorAll('[data-dot]').forEach((dot, dotIndex) => {
                dot.classList.toggle('is-on', dotIndex === index)
              })
            },
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [reduced, studyId])

  function goTo(index) {
    const desktop = window.matchMedia('(min-width: 900px)').matches
    if (!desktop) {
      trackRef.current?.children[index]?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      })
      return
    }
    const trigger = ScrollTrigger.getAll().find((item) => item.trigger === sectionRef.current)
    if (!trigger) return
    const progress = phases.length <= 1 ? 0 : index / (phases.length - 1)
    const top = trigger.start + (trigger.end - trigger.start) * progress
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="journey" className="journey" aria-label="The Journey" ref={sectionRef}>
      <div className="journey__layout">
        <header className="journey__head wrap">
          <div>
            <p className="anno">03 — The Journey</p>
            <h2 className="section-title">
              {project.title}
              <em> — a closer look.</em>
            </h2>
          </div>
          <div className="journey__switch" role="tablist" aria-label="Choose a study">
            {projects.map((item, index) => (
              <button
                key={item.id}
                id={`journey-tab-${item.id}`}
                type="button"
                role="tab"
                aria-controls="journey-panel"
                aria-selected={item.id === project.id}
                tabIndex={item.id === project.id ? 0 : -1}
                className={item.id === project.id ? 'is-on' : ''}
                onClick={() => onSelect(item.id)}
                onKeyDown={(event) => moveTab(event, index)}
              >
                {String(index + 1).padStart(2, '0')} {item.title}
              </button>
            ))}
          </div>
        </header>
        <div className="journey__progress">
          <span ref={labelRef}>{phases[0].label}</span>
          <div>
            <i ref={barRef} />
          </div>
        </div>
        <div
          className="journey__viewport"
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${project.id}`}
          tabIndex={0}
          ref={viewportRef}
        >
          <div className="journey__track" ref={trackRef}>
            {phases.map((phase, index) => (
              <article key={`${project.id}-${phase.id}`} className="journey__phase" data-label={phase.label}>
                <div className="phase__copy">
                  <p className="anno">
                    {String(index + 1).padStart(2, '0')} — {phase.label}
                  </p>
                  <p className="phase__kicker">{phase.kicker}</p>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </div>
                <PhaseVisual phase={phase} project={project} />
              </article>
            ))}
          </div>
        </div>
        <div className="journey__nav wrap">
          <div className="journey__dots">
            {phases.map((phase, index) => (
              <button key={phase.id} type="button" data-dot className={index === 0 ? 'is-on' : ''} onClick={() => goTo(index)}>
                <span className="sr">{phase.label}</span>
              </button>
            ))}
          </div>
          <div className="journey__arrows">
            <button type="button" className="btn" onClick={() => goTo(0)} aria-label="First movement">
              <ArrowLeft size={14} />
              {phases[0].label}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => goTo(phases.length - 1)}
              aria-label={`Last movement: ${phases[phases.length - 1].label}`}
            >
              {phases[phases.length - 1].label}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
