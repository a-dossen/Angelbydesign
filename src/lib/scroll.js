export function scrollToId(id, reduced = false) {
  const node = document.getElementById(id)
  if (!node) return
  node.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${id}`)
}
