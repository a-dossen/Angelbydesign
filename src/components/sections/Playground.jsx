import { useState } from 'react'
import { experiments } from '../../data/playground.js'
import { HaloBench, Pigment, PromptBloom, Starwriting, TypeTension } from '../playground/Experiments.jsx'

const views = {
  signal: Starwriting,
  pigment: Pigment,
  halo: HaloBench,
  type: TypeTension,
  bloom: PromptBloom,
}

export default function Playground({ reduced }) {
  const [current, setCurrent] = useState(experiments[0].id)
  const experiment = experiments.find((item) => item.id === current) ?? experiments[0]
  const View = views[experiment.id]

  function moveTab(event, index) {
    let nextIndex = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % experiments.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + experiments.length) % experiments.length
    } else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = experiments.length - 1
    else return

    event.preventDefault()
    const nextExperiment = experiments[nextIndex]
    setCurrent(nextExperiment.id)
    document.getElementById(`experiment-tab-${nextExperiment.id}`)?.focus()
  }

  return (
    <section id="playground" className="section playground" aria-labelledby="playground-title">
      <div className="wrap">
        <header className="section-head playground__head" data-reveal>
          <div className="playground__eyebrow">
            <p className="anno">05 — The Playground</p>
            <p className="anno">A little beyond the job title <span aria-hidden="true">✳</span></p>
          </div>
          <h2 className="section-title" id="playground-title">
            Curiosity has no
            <em> final destination.</em>
          </h2>
          <p className="lede">
            A digital playground for creative coding, visual ideas, small interfaces, and things that are
            interesting simply because they might be possible.
          </p>
        </header>
        <div className="experiment-tabs" role="tablist" aria-label="Experiments">
          {experiments.map((item, index) => (
            <button
              key={item.id}
              id={`experiment-tab-${item.id}`}
              type="button"
              role="tab"
              aria-controls="playground-panel"
              aria-selected={item.id === experiment.id}
              tabIndex={item.id === experiment.id ? 0 : -1}
              className={item.id === experiment.id ? 'is-on' : ''}
              onClick={() => setCurrent(item.id)}
              onKeyDown={(event) => moveTab(event, index)}
            >
              <span>{item.index}</span>
              {item.title}
            </button>
          ))}
        </div>
        <div
          className={`stage stage--${experiment.id}`}
          id="playground-panel"
          role="tabpanel"
          aria-labelledby={`experiment-tab-${experiment.id}`}
          tabIndex={0}
          key={experiment.id}
        >
          <div className="stage__copy">
            <p className="anno">{experiment.index} / {experiment.category}</p>
            <h3>{experiment.title}</h3>
            <p>{experiment.summary}</p>
            <span className="stage__spark" aria-hidden="true">✳</span>
          </div>
          <View reduced={reduced} />
        </div>
        <p className="playground__footnote">
          Made for wondering. Some studies are sketches, not finished products.
        </p>
      </div>
    </section>
  )
}
