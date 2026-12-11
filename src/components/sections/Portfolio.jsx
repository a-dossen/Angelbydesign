import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects.js'
import PortfolioScene from '../../scenes/PortfolioScene.jsx'
import ProjectCover from '../project/ProjectCover.jsx'

const interests = [
  'Human-centered technology',
  'Product design',
  'Artificial intelligence',
  'Digital equity',
  'Creative development',
]

export default function Portfolio({ reduced, onOpen }) {
  const pointer = useRef({ x: 0, y: 0 })

  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function openProject(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onOpen(id)
  }

  return (
    <section id="portfolio" className="section portfolio" aria-label="Selected work" onPointerMove={onMove}>
      <PortfolioScene pointer={pointer} reduced={reduced} />
      <div className="wrap portfolio__inner">
        <div className="portfolio__intro" data-reveal>
          <div>
            <p className="anno">A practice of possibility</p>
            <h2>An endless curiosity for what could be.</h2>
          </div>
          <div>
            <p>Exploring the ideas and tools that make technology feel more human.</p>
            <ul className="interests" aria-label="Areas of interest">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>
        <header className="section-head" data-reveal>
          <p className="anno">02 — Selected work</p>
          <h2 className="section-title">
            A collection of work,
            <em> each with its own weather.</em>
          </h2>
          <p className="lede">
            Product thinking, engineering, and creative technology — gathered across eight case studies.
          </p>
        </header>
        <div className="projects">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="work-piece"
              style={{ '--project-accent': project.accent }}
              data-reveal
            >
              <a
                className="work-piece__link"
                href={`/work/${project.id}`}
                aria-label={`Open ${project.title} case study`}
                onClick={(event) => openProject(event, project.id)}
              >
                <div className="work-piece__heading">
                  <span className="work-piece__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="anno">{project.category}</span>
                </div>
                <ProjectCover project={project} />
                <div className="work-piece__details">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.tagline}</p>
                  </div>
                  <div className="work-piece__meta">
                    <span>{project.timeline}</span>
                    <span className="work-piece__open">
                      Case study
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
