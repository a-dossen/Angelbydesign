import { useState } from 'react'

export default function VideoBlock({ src, title, poster }) {
  const [unavailable, setUnavailable] = useState(false)

  if (unavailable) {
    return (
      <figure className="project-video project-video--unavailable" role="status">
        {poster && <img src={poster} alt="" />}
        <figcaption className="project-block__caption">
          <span>{title}</span>
          <span>Video coming soon</span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="project-video">
      <video
        controls
        preload="metadata"
        playsInline
        poster={poster}
        aria-label={title}
        onError={() => setUnavailable(true)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      <figcaption className="project-block__caption">{title}</figcaption>
    </figure>
  )
}
