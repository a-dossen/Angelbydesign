import { useState } from 'react'

const sandbox =
  'allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox'

export default function EmbedFrame({ embedUrl, title, aspect = '16:9' }) {
  const [loaded, setLoaded] = useState(false)
  const phone = aspect === '375:687'

  return (
    <figure className={`project-embed${phone ? ' project-embed--phone' : ''}`}>
      <div className="project-embed__frame" style={{ aspectRatio: aspect.replace(':', ' / ') }}>
        {loaded ? (
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            sandbox={sandbox}
            allowFullScreen
          />
        ) : (
          <button
            className="project-embed__load"
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Load ${title}`}
          >
            <span aria-hidden="true">↗</span>
            Load prototype
          </button>
        )}
      </div>
      <figcaption className="project-block__caption">
        {title}
        <a href={embedUrl} target="_blank" rel="noopener noreferrer">
          Open in new tab
        </a>
      </figcaption>
    </figure>
  )
}
