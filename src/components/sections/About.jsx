import { ArrowUpRight } from 'lucide-react'
import { about } from '../../data/about.js'
import { site } from '../../data/site.js'
import { scrollToId } from '../../lib/scroll.js'
import Portrait from '../ui/Portrait.jsx'

export default function About({ reduced }) {
  return (
    <section id="about" className="section about" aria-label="About Me">
      <div className="wrap">
        <header className="about__masthead" data-reveal>
          <div>
            <p className="anno">{about.kicker}</p>
            <h2 className="about__headline">{about.headline}</h2>
          </div>
          <p className="about__masthead-note">
            A little about the questions, ideas, and disciplines behind my work.
          </p>
        </header>

        <div className="about__editorial">
          <div className="about__visual-column">
            <div className="about__portrait-wrap" data-reveal>
              <Portrait />
              <p className="about__portrait-index anno">Portrait · 01</p>
            </div>
            <section className="about__education" aria-labelledby="education-title" data-reveal>
              <div className="about__subhead">
                <p className="anno">The academic footnote</p>
                <h3 id="education-title">{about.university}</h3>
              </div>
              <dl>
                {about.education.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="about__story" data-reveal>
            <div className="about__nameplate">
              <p className="anno">The person behind the practice</p>
              <h3>{about.name}</h3>
            </div>
            <div className="about__biography">
              {about.biography.map((paragraph, index) =>
                index === 1 ? (
                  <blockquote key={paragraph}>{paragraph}</blockquote>
                ) : (
                  <p key={paragraph}>{paragraph}</p>
                ),
              )}
            </div>
            <div className="about__practice">
              <p className="anno">Areas I keep returning to</p>
              <ol>
                {about.disciplines.map((discipline, index) => (
                  <li key={discipline}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {discipline}
                  </li>
                ))}
              </ol>
            </div>
            <button type="button" className="btn" onClick={() => scrollToId('connect', reduced)}>
              Write to {site.owner.split(' ')[0]}
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <section className="about__personal" aria-labelledby="personal-title">
          <header className="about__personal-head" data-reveal>
            <p className="anno">A personal index</p>
            <h3 id="personal-title">A few things that make me, me.</h3>
          </header>
          <ol className="about__notes">
            {about.personal.map((item) => (
              <li key={item.index} data-reveal>
                <span className="about__note-index">{item.index}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  )
}
