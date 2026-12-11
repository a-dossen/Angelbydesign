import { useEffect, useState } from 'react'

export function useOnScreen(ref, { eager = false, rootMargin = '480px' } = {}) {
  const [on, setOn] = useState(eager)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setOn(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return on
}
