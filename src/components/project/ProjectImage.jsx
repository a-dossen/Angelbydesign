import { useState } from 'react'

export default function ProjectImage({ src, alt, className = '', caption }) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <figure className={`project-image ${className}`}>
      {unavailable ? (
        <div className="project-media-placeholder" role="status">
          <strong>Image coming soon</strong>
          <span>{alt}</span>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" onError={() => setUnavailable(true)} />
      )}
      {caption && <figcaption className="project-block__caption">{caption}</figcaption>}
    </figure>
  )
}
