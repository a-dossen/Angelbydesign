import { ArrowUpRight } from 'lucide-react'

export default function LinkCard({ href, label, description }) {
  return (
    <a className="project-link-card" href={href} target="_blank" rel="noopener noreferrer">
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  )
}
