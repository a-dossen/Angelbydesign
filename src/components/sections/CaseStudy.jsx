import { useMemo, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../../data/projects.js'
import BlockRenderer from '../project/BlockRenderer.jsx'
import ProjectCover from '../project/ProjectCover.jsx'

const stages = [
  { id: 'research', label: 'Research' },
  { id: 'ideation', label: 'Ideation' },
  { id: 'prototype', label: 'Prototype' },
  { id: 'impact', label: 'Impact' },
]

export default function CaseStudy({ project, onBack, onOpen, reduced }) {
  const trackRef = useRef(null)
  const visibleStages = useMemo(
    () => stages.filter((stage) => project.stages[stage.id]?.length),
    [project],
  )
  const currentIndex = projects.findIndex((item) => item.id === project.id)
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIndex + 1) % projects.length]

  function goToStage(index) {
    const panel = trackRef.current?.children[index]
    panel?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      inline: 'start',
      block: 'nearest',
    })
    panel?.focus({ preventScroll: true })
  }

  function moveStage(event) {
    if (event.target instanceof HTMLElement && event.target.closest('a, button, input, textarea, select, iframe, video')) {
      return
    }

    const current = Array.from(trackRef.current?.children ?? []).findIndex(
      (panel) => panel === event.target || panel.contains(event.target),
    )
    if (current < 0) return

    if (event.key === 'ArrowRight' && current < visibleStages.length - 1) {
      event.preventDefault()
      goToStage(current + 1)
    } else if (event.key === 'ArrowLeft' && current > 0) {
      event.preventDefault()
      goToStage(current - 1)
    }
  }

  function interceptNavigation(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onOpen(id)
  }

  function backToWork(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onBack()
  }

  return (
    <main className="case-study" style={{ '--project-accent': project.accent }}>
      <header className="case-study__bar">
        <a className="case-study__brand" href="/#portfolio" onClick={backToWork}>
          <span>ANGEL BY DESIGN</span>
          <small>Selected work</small>
        </a>
        <a className="btn" href="/#portfolio" onClick={backToWork}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back to work
        </a>
      </header>

      <section className="case-study__hero wrap" aria-labelledby="case-title">
        <div className="case-study__intro">
          <p className="anno">{project.category}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-study__subtitle">{project.tagline}</p>
          <p className="case-study__summary">{project.summary}</p>
          <dl className="case-study__metadata">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{project.tools.join(' · ') || 'TODO: add tools'}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
          </dl>
        </div>
      </section>

      {project.metrics.length > 0 && (
        <section className="case-study__metrics wrap" aria-label="Project outcomes">
          {project.metrics.map((metric) => (
            <p key={metric}>{metric}</p>
          ))}
        </section>
      )}

      <div className="case-study__cover wrap">
        <ProjectCover project={project} />
      </div>

      {visibleStages.length > 0 && (
        <>
          <nav className="case-study__stage-nav" aria-label="Case study stages">
            <div className="wrap">
              {visibleStages.map((stage, index) => (
                <button key={stage.id} type="button" onClick={() => goToStage(index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {stage.label}
                </button>
              ))}
            </div>
          </nav>

          <div
            className="case-study__stage-track wrap"
            ref={trackRef}
            tabIndex={0}
            aria-label="Project stages. Use the left and right arrow keys to navigate."
            onKeyDown={moveStage}
          >
            {visibleStages.map((stage, index) => (
              <section
                className="case-study__stage"
                id={`stage-${stage.id}`}
                key={stage.id}
                tabIndex={-1}
                aria-labelledby={`stage-${stage.id}-title`}
              >
                <header className="case-study__stage-heading">
                  <p className="anno">{String(index + 1).padStart(2, '0')} / {stage.label}</p>
                  <h2 id={`stage-${stage.id}-title`}>{stage.label}</h2>
                </header>
                <div className="case-study__stage-content">
                  {project.stages[stage.id].map((block, blockIndex) => (
                    <BlockRenderer key={`${stage.id}-${block.type}-${blockIndex}`} block={block} />
                  ))}
                </div>
                <div className="case-study__stage-controls">
                  <button
                    className="btn"
                    type="button"
                    disabled={index === 0}
                    onClick={() => goToStage(index - 1)}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    Previous stage
                  </button>
                  <span>{index + 1} / {visibleStages.length}</span>
                  <button
                    className="btn"
                    type="button"
                    disabled={index === visibleStages.length - 1}
                    onClick={() => goToStage(index + 1)}
                  >
                    Next stage
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </section>
            ))}
          </div>
        </>
      )}

      <footer className="case-study__footer wrap">
        <a className="case-study__project-link" href={`/work/${previousProject.id}`} onClick={(event) => interceptNavigation(event, previousProject.id)}>
          <span className="anno">Previous project</span>
          <strong>{previousProject.title}</strong>
        </a>
        <a className="btn" href="/#portfolio" onClick={backToWork}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back to work
        </a>
        <a className="case-study__project-link case-study__project-link--next" href={`/work/${nextProject.id}`} onClick={(event) => interceptNavigation(event, nextProject.id)}>
          <span className="anno">Next project</span>
          <strong>{nextProject.title}</strong>
        </a>
      </footer>
    </main>
  )
}
