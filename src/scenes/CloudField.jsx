import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import ModelSwitch from './FittedModel.jsx'
import { models } from '../data/models.js'

function createCloudGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1, 2)
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i)
    const y = position.getY(i)
    const z = position.getZ(i)
    const swell = 1 + 0.16 * Math.sin(x * 3.2 + 1.2) * Math.cos(y * 2.4) + 0.06 * Math.sin(z * 5.1)
    position.setXYZ(i, x * swell * 1.35, y * swell * 0.62, z * swell)
  }
  geometry.computeVertexNormals()
  return geometry
}

export function CloudCluster({ position, scale = 1, color = '#e7eef3', opacity = 0.42, speed = 1, reduced = false }) {
  const ref = useRef(null)
  const geometry = useMemo(() => createCloudGeometry(), [])
  const seed = position[0] * 1.7 + position[1]

  useFrame(({ clock }) => {
    if (reduced || !ref.current) return
    const t = clock.elapsedTime * speed
    ref.current.position.y = position[1] + Math.sin(t * 0.45 + seed) * 0.12
  })

  return (
    <group ref={ref} position={position} scale={scale}>
      <ModelSwitch url={models.cloud} height={1.15}>
        {[
          [0, 0, 0, 1],
          [-0.72, -0.08, 0.1, 0.72],
          [0.78, -0.02, -0.08, 0.64],
          [0.1, 0.28, -0.12, 0.58],
          [-0.2, -0.16, 0.28, 0.5],
        ].map(([x, y, z, s]) => (
          <mesh key={`${x}-${y}-${z}`} position={[x, y, z]} scale={s} geometry={geometry}>
            <meshStandardMaterial
              color={color}
              transparent
              opacity={opacity}
              roughness={1}
              metalness={0}
              depthWrite={false}
            />
          </mesh>
        ))}
      </ModelSwitch>
    </group>
  )
}

const heavenClouds = [
  { position: [-3.4, 0.2, -2.4], scale: 1.15, color: '#d5dee6', opacity: 0.34, speed: 0.8 },
  { position: [-1.6, -1.35, -1.1], scale: 0.95, color: '#eef2f4', opacity: 0.4, speed: 1 },
  { position: [2.8, -1.15, -1.4], scale: 1.25, color: '#e4e2ec', opacity: 0.32, speed: 0.7 },
  { position: [0.4, 1.7, -3.6], scale: 1.4, color: '#c9d5df', opacity: 0.22, speed: 0.55 },
  { position: [-2.5, 1.35, -4.2], scale: 1.1, color: '#f1f0ed', opacity: 0.18, speed: 0.6 },
  { position: [3.5, 1.05, -3.8], scale: 0.9, color: '#d7e3ea', opacity: 0.2, speed: 0.9 },
]

export default function CloudField({ clouds = heavenClouds, opacityScale = 1, reduced = false }) {
  return (
    <group>
      {clouds.map((cloud) => (
        <CloudCluster
          key={cloud.position.join('-')}
          {...cloud}
          opacity={cloud.opacity * opacityScale}
          reduced={reduced}
        />
      ))}
    </group>
  )
}

export const portfolioClouds = [
  { position: [-3.2, 0.4, -2], scale: 1.3, color: '#dfe7ee', opacity: 0.28, speed: 0.6 },
  { position: [2.6, -0.6, -2.4], scale: 1.5, color: '#e7e4ef', opacity: 0.22, speed: 0.45 },
  { position: [0.2, 1.2, -3.5], scale: 1.1, color: '#f1f0ed', opacity: 0.16, speed: 0.7 },
  { position: [-1.4, -1.4, -1.6], scale: 0.9, color: '#c5d4df', opacity: 0.2, speed: 0.5 },
]
