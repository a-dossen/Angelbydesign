export default function PdfViewer({ src, title, placeholder = false }) {
  if (placeholder) {
    return (
      <div className="project-media-placeholder" role="status">
        <strong>{title}</strong>
        <span>PDF coming soon</span>
      </div>
    )
  }

  return (
    <figure className="project-pdf">
      <object data={src} type="application/pdf" aria-label={title}>
        <p>
          This browser cannot display the PDF.{' '}
          <a href={src} download>
            Download {title}
          </a>
        </p>
      </object>
      <figcaption className="project-block__caption">
        {title}
        <a href={src} download>
          Download PDF
        </a>
      </figcaption>
    </figure>
  )
}
