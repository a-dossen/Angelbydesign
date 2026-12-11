import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'

function useGlowTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const context = canvas.getContext('2d')
    const gradient = context.createRadialGradient(64, 64, 6, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(255,231,173,0.98)')
    gradient.addColorStop(0.45, 'rgba(237,183,82,0.34)')
    gradient.addColorStop(1, 'rgba(237,183,82,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 128, 128)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}

export default function Halo({
  position = [0, 2.72, 0],
  color = '#edcc82',
  speed = 0.6,
  reduced = false,
  scale = 1,
}) {
  const group = useRef(null)
  const glow = useGlowTexture()

  useFrame((_, delta) => {
    if (reduced || !group.current) return
    group.current.rotation.z += delta * speed
  })

  return (
    <group position={position} scale={scale}>
      <Billboard>
        <mesh>
          <planeGeometry args={[1.7, 1.7]} />
          <meshBasicMaterial map={glow} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </Billboard>
      <group ref={group} rotation={[Math.PI / 2.15, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.46, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#fff1c8"
            emissive={color}
            emissiveIntensity={2.2}
            metalness={0.85}
            roughness={0.16}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[0, 0, 0.4]}>
          <torusGeometry args={[0.46, 0.006, 8, 64]} />
          <meshBasicMaterial color="#edcc82" transparent opacity={0.9} />
        </mesh>
      </group>
    </group>
  )
}
