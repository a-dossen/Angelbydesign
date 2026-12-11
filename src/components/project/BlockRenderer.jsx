import EmbedFrame from './EmbedFrame.jsx'
import LinkCard from './LinkCard.jsx'
import PdfViewer from './PdfViewer.jsx'
import ProjectImage from './ProjectImage.jsx'
import VideoBlock from './VideoBlock.jsx'

export default function BlockRenderer({ block }) {
  switch (block.type) {
    case 'text':
      return (
        <article className="project-text-block">
          <h3>{block.heading}</h3>
          <p>{block.body}</p>
        </article>
      )
    case 'image':
      return <ProjectImage {...block} />
    case 'pdf':
      return <PdfViewer {...block} />
    case 'video':
      return <VideoBlock {...block} />
    case 'youtube':
    case 'figma':
    case 'uizard':
      return <EmbedFrame {...block} />
    case 'link':
      return <LinkCard {...block} />
    default:
      return (
        <div className="project-media-placeholder" role="status">
          <strong>Content coming soon</strong>
          <span>Unsupported project content</span>
        </div>
      )
  }
}
