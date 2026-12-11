import ProjectImage from './ProjectImage.jsx'

export default function ProjectCover({ project, className = '' }) {
  return (
    <ProjectImage
      className={`project-cover ${project.id === 'calm-in-chaos' ? 'project-cover--landscape' : ''} ${className}`}
      src={project.cover}
      alt={`${project.title} project cover`}
    />
  )
}
