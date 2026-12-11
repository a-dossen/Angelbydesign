import { Component, useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { useOnScreen } from '../hooks/useOnScreen.js'

function Wake() {
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    invalidate()
  }, [invalidate])
  return null
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: false }
  }

  static getDerivedStateFromError() {
    return { error: true }
  }

  render() {
    if (this.state.error) return this.props.fallback ?? null
    return this.props.children
  }
}

export default function SceneSlot({
  className,
  eager = false,
  active = true,
  reduced = false,
  children,
  fallback = null,
  ...canvasProps
}) {
  const ref = useRef(null)
  const visible = useOnScreen(ref, { eager })
  const frameloop = reduced ? 'demand' : visible && active ? 'always' : 'never'

  return (
    <div ref={ref} className={className}>
      <SceneBoundary fallback={fallback}>
        <Canvas
          fallback={fallback}
          dpr={[1, 1.5]}
          frameloop={frameloop}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
          }}
          {...canvasProps}
        >
          <Wake />
          {children}
        </Canvas>
      </SceneBoundary>
    </div>
  )
}
