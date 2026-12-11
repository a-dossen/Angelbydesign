import { site } from '../../data/site.js'

export default function Loader({ onEnter }) {
  return (
    <div className="loader" role="dialog" aria-label="Enter Angel by Design">
      <div className="loader__ring" aria-hidden="true" />
      <p className="anno">A private heaven</p>
      <p className="loader__name">{site.name}</p>
      <p className="loader__tag">{site.tagline}</p>
      <button type="button" className="btn btn--solid" onClick={onEnter}>
        Enter
      </button>
    </div>
  )
}
