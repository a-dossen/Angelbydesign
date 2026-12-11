import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { disciplines, projects } from '../../data/projects.js'
import PortfolioScene from '../../scenes/PortfolioScene.jsx'

export default function Portfolio({ activeId, reduced, onOpen }) {
  const pointer = useRef({ x: 0, y: 0 })
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((project) => filter === 'All' || project.disciplines.includes(filter))

  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section id="portfolio" className="section portfolio" aria-label="The Portfolio" onPointerMove={onMove}>
      <PortfolioScene pointer={pointer} reduced={reduced} />
      <div className="wrap portfolio__inner">
        <header className="section-head" data-reveal>
          <p className="anno">02 — The Portfolio</p>
          <h2 className="section-title">
            Selected studies,
            <em> resting on clouds.</em>
          </h2>
          <p className="lede">
            Four self-initiated rooms. Open any of them and the journey slides sideways through research, ideation, design, development, and outcomes.
          </p>
        </header>
        <div className="filters" role="toolbar" aria-label="Filter studies">
          {disciplines.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? 'is-on' : ''}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="projects">
          {visible.length === 0 ? (
            <p className="empty">
              Nothing in this cloud.
              <button type="button" className="btn" onClick={() => setFilter('All')}>
                Show all
              </button>
            </p>
          ) : (
            visible.map((project) => (
              <article
                key={project.id}
                className={`project ${activeId === project.id ? 'is-live' : ''}`}
                style={{ '--mist': project.palette[0], '--glow': project.palette[1] }}
                data-reveal
              >
                <div className="project__copy">
                  <p className="anno">
                    {project.index} / {project.year}
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul>
                    {project.disciplines.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button type="button" className="btn" onClick={() => onOpen(project.id)}>
                    Open study
                    <ArrowUpRight size={14} />
                  </button>
                </div>
                <div className="project__visual" aria-hidden="true">
                  <div className="project__cloud">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="project__relic">
                    <strong>{project.index}</strong>
                    <em>{project.client}</em>
                    <small>{project.role}</small>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
