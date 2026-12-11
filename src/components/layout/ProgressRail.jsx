import { nav } from '../../data/site.js'
import { scrollToId } from '../../lib/scroll.js'

export default function ProgressRail({ active, reduced, onNavigate }) {
  return (
    <nav className="rail" aria-label="Section index">
      {nav.map((item) => (
        <button
          key={item.id}
          type="button"
          className={active === item.id ? 'is-on' : ''}
          aria-current={active === item.id ? 'true' : undefined}
          aria-label={item.label}
          onClick={() => {
            onNavigate(item.id)
            scrollToId(item.id, reduced)
          }}
        >
          <span aria-hidden="true">{item.index}</span>
          <b className="rail__label" aria-hidden="true">{item.label}</b>
        </button>
      ))}
    </nav>
  )
}
