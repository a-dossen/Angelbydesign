function CalmArtwork() {
  return (
    <div className="artwork__calm">
      <div className="calm-screen">
        <div className="calm-screen__top">
          <strong>CALM IN CHAOS</strong>
          <span>OFFLINE MODE</span>
        </div>
        <div className="calm-screen__copy">
          <small>SUPPORT, CLOSE BY</small>
          <strong>Find a safe place.</strong>
        </div>
        <div className="calm-screen__map">
          <i />
          <i />
          <i />
          <span>LOCAL RESOURCES</span>
        </div>
        <div className="calm-screen__actions">
          <span>Find a resource</span>
          <b>Get help now</b>
        </div>
      </div>
      <span className="artwork__orbit artwork__orbit--calm" />
    </div>
  )
}

function HoneywellArtwork() {
  return (
    <div className="artwork__honeywell">
      <div className="honeywell-board">
        <div className="honeywell-board__top">
          <span>DOCUMENT PIPELINE</span>
          <span>PDF → XML</span>
        </div>
        <div className="honeywell-board__flow">
          {['EXTRACT', 'OCR', 'LLM', 'VALIDATE'].map((step, index) => (
            <div className="pipeline-step" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
        <div className="honeywell-board__output">
          <span>STRUCTURED OUTPUT</span>
          <p>
            <i>&lt;document&gt;</i>
            <i> &nbsp;&lt;record /&gt;</i>
            <i>&lt;/document&gt;</i>
          </p>
        </div>
      </div>
      <span className="artwork__orbit artwork__orbit--honeywell" />
    </div>
  )
}

function RootedArtwork() {
  return (
    <div className="artwork__rooted">
      <div className="rooted-phone">
        <span className="rooted-phone__speaker" />
        <div className="rooted-phone__screen">
          <span className="rooted-phone__label">A MOBILE PRODUCT</span>
          <strong>rooted</strong>
          <div className="rooted-phone__form">
            <i />
            <i />
            <i />
          </div>
          <span className="rooted-phone__downloads">500+ <small>downloads</small></span>
        </div>
      </div>
      <span className="artwork__orbit artwork__orbit--rooted" />
    </div>
  )
}

function ExperimentsArtwork() {
  return (
    <div className="artwork__experiments">
      <div className="experiment-tile experiment-tile--ai">
        <span>01 / AI</span>
        <strong>Possible<br />futures</strong>
      </div>
      <div className="experiment-tile experiment-tile--design">
        <span>02 / DESIGN</span>
        <i />
      </div>
      <div className="experiment-tile experiment-tile--interaction">
        <span>03 / INTERACTION</span>
        <b />
      </div>
      <div className="experiment-tile experiment-tile--development">
        <span>04 / CREATIVE DEVELOPMENT</span>
        <i>01—04</i>
      </div>
    </div>
  )
}

const artwork = {
  calm: CalmArtwork,
  honeywell: HoneywellArtwork,
  rooted: RootedArtwork,
  experiments: ExperimentsArtwork,
}

export default function ProjectArtwork({ project }) {
  const Artwork = artwork[project.artwork]

  return (
    <div
      className={`project-art project-art--${project.artwork}`}
      style={{ '--project-accent': project.accent }}
      role="img"
      aria-label={`Conceptual mockup for ${project.title}; not an original project screenshot`}
    >
      <span className="project-art__disclaimer">Conceptual mockup · not original screenshot</span>
      <Artwork />
    </div>
  )
}
