import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects.js'
import ProjectArtwork from '../ui/ProjectArtwork.jsx'

export default function CaseStudy({ project, onBack, onOpen }) {
  const currentIndex = projects.findIndex((item) => item.id === project.id)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  function openNext(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onOpen(nextProject.id)
  }

  return (
    <main className={`case-study case-study--${project.artwork}`} style={{ '--project-accent': project.accent }}>
      <header className="case-study__bar">
        <button type="button" className="case-study__brand" onClick={onBack}>
          <span>ANGEL BY DESIGN</span>
          <small>Selected work</small>
        </button>
        <button type="button" className="btn" onClick={onBack}>
          <ArrowLeft size={14} />
          All projects
        </button>
      </header>

      <section className="case-study__hero wrap" aria-labelledby="case-title">
        <div className="case-study__index" aria-hidden="true">
          {project.index}
        </div>
        <div className="case-study__intro">
          <p className="anno">{project.category}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-study__subtitle">{project.subtitle}</p>
          <dl className="case-study__metadata">
            <div>
              <dt>Project</dt>
              <dd>{project.role}</dd>
            </div>
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <figure className="case-study__art wrap">
        <ProjectArtwork project={project} />
        <figcaption>Conceptual mockup created for this portfolio — not an original project screenshot.</figcaption>
      </figure>

      <section className="case-study__overview wrap" aria-labelledby="case-overview-title">
        <p className="anno">Project overview</p>
        <div>
          <h2 id="case-overview-title">{project.summary}</h2>
        </div>
      </section>

      <section className="case-study__details wrap" aria-label={`${project.title} project details`}>
        {project.sections.map((section, index) => (
          <article className="case-study__detail" key={section.title}>
            <span className="case-study__detail-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <p className="anno">{project.index} / {String(index + 1).padStart(2, '0')}</p>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="case-study__focus wrap" aria-labelledby="case-focus-title">
        <div>
          <p className="anno">The project, in focus</p>
          <h2 id="case-focus-title">What shaped the work.</h2>
        </div>
        <ul>
          {project.highlights.map((highlight, index) => (
            <li key={highlight}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      <footer className="case-study__footer wrap">
        <button type="button" className="btn" onClick={onBack}>
          <ArrowLeft size={14} />
          Return to selected work
        </button>
        <a href={`/work/${nextProject.id}`} className="case-study__next" onClick={openNext}>
          <span className="anno">Next project · {nextProject.index}</span>
          <strong>{nextProject.title}</strong>
          <ArrowUpRight size={18} />
        </a>
      </footer>
    </main>
  )
}
