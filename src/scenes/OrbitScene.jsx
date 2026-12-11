import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import Halo from './Halo.jsx'
import SceneSlot from './SceneSlot.jsx'

function Bench({ color, speed, tilt, drag, reduced }) {
  const group = useRef(null)

  useFrame((_, delta) => {
    if (!group.current) return
    if (!reduced) group.current.rotation.y += delta * speed
    const target = tilt + drag.current
    group.current.rotation.x += (target - group.current.rotation.x) * 0.08
  })

  return (
    <group ref={group}>
      <Halo position={[0, 0, 0]} color={color} speed={0} reduced scale={1.4} />
      <mesh>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshPhysicalMaterial color="#F1F0ED" metalness={0.2} roughness={0.25} clearcoat={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.004, 8, 80]} />
        <meshBasicMaterial color="#BFC1C8" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

export default function OrbitScene({ color, speed, tilt, drag, reduced }) {
  return (
    <SceneSlot
      className="bench__scene"
      eager
      active
      reduced={reduced}
      camera={{ position: [0, 0.1, 3.1], fov: 40 }}
    >
      <color attach="background" args={['#12121a']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 4]} intensity={2} color="#F1F0ED" />
      <pointLight position={[0, 1.2, 1]} intensity={6} color={color} distance={6} />
      <Bench color={color} speed={speed} tilt={tilt} drag={drag} reduced={reduced} />
    </SceneSlot>
  )
}
