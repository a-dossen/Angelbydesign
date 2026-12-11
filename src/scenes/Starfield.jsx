import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Starfield({ count = 900, radius = 16 }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 6 + Math.random() * radius
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      values[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      values[i * 3 + 1] = r * Math.cos(phi) * 0.72 + 1.2
      values[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 4
    }
    return values
  }, [count, radius])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.elapsedTime * 0.012
    const material = ref.current.material
    material.opacity = 0.72 + Math.sin(clock.elapsedTime * 0.8) * 0.12
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#F1F0ED" size={0.028} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}
