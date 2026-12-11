import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Halo from './Halo.jsx'

function useWingGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(0.15, 0.55, 0.85, 1.05, 1.7, 0.72)
    shape.bezierCurveTo(2.05, 0.5, 1.85, 0.08, 1.5, -0.02)
    shape.bezierCurveTo(1.2, 0.22, 0.72, 0.08, 0.42, -0.42)
    shape.bezierCurveTo(0.78, -0.18, 1.05, -0.62, 0.58, -1.05)
    shape.bezierCurveTo(0.28, -0.72, 0.1, -0.32, 0, 0)
    const geometry = new THREE.ShapeGeometry(shape, 12)
    geometry.computeVertexNormals()
    return geometry
  }, [])
}

function useDressGeometry() {
  return useMemo(() => {
    const points = [
      [0.16, 0],
      [0.26, 0.04],
      [0.3, 0.16],
      [0.22, 0.3],
      [0.17, 0.4],
      [0.2, 0.5],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(points, 28)
  }, [])
}

function Wing({ geometry, side = 1, pose, reduced }) {
  const ref = useRef(null)
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry])
  const spread = pose === 'closing' ? 0.7 : 0.42

  useFrame(({ clock }) => {
    if (!ref.current) return
    const flap = reduced ? 0 : Math.sin(clock.elapsedTime * 1.35) * 0.06
    ref.current.rotation.y = side * (spread + flap)
    ref.current.rotation.z = side * (pose === 'closing' ? -0.16 : -0.08)
  })

  return (
    <group ref={ref} position={[side * 0.12, 1.48, -0.08]} scale={[side, 1, 1]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#A7C5D8"
          roughness={0.22}
          metalness={0.35}
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#F1F0ED" transparent opacity={0.55} />
      </lineSegments>
    </group>
  )
}

function Pearls({ reduced }) {
  const ref = useRef(null)
  const pearls = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => ({
        angle: (index / 6) * Math.PI * 2,
        y: 1.35 + (index % 3) * 0.38,
        radius: 1.15 + (index % 2) * 0.18,
        size: 0.04 + (index % 3) * 0.012,
      })),
    [],
  )

  useFrame(({ clock }) => {
    if (reduced || !ref.current) return
    const t = clock.elapsedTime * 0.32
    ref.current.children.forEach((child, index) => {
      const pearl = pearls[index]
      child.position.set(
        Math.cos(pearl.angle + t) * pearl.radius,
        pearl.y + Math.sin(t * 1.4 + index) * 0.06,
        Math.sin(pearl.angle + t) * 0.42,
      )
    })
  })

  return (
    <group ref={ref}>
      {pearls.map((pearl, index) => (
        <mesh key={pearl.angle} position={[pearl.radius, pearl.y, 0]}>
          <sphereGeometry args={[pearl.size, 16, 16]} />
          <meshPhysicalMaterial
            color={index % 2 === 0 ? '#F1F0ED' : '#A9A0C4'}
            metalness={0.9}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function AngelFigure({ reduced = false, pose = 'intro' }) {
  const wing = useWingGeometry()
  const dress = useDressGeometry()
  const group = useRef(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.position.y = reduced ? 0 : Math.sin(clock.elapsedTime * 0.7) * 0.06
    group.current.rotation.z = pose === 'closing' && !reduced ? 0.045 + Math.sin(clock.elapsedTime * 0.4) * 0.015 : pose === 'closing' ? 0.045 : 0
  })

  return (
    <group ref={group}>
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.85, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.28} depthWrite={false} />
      </mesh>

      <mesh position={[0, 0.16, 0]} scale={[1, 0.28, 0.72]}>
        <sphereGeometry args={[0.42, 24, 16]} />
        <meshStandardMaterial color="#f4f7f8" roughness={1} />
      </mesh>
      <mesh position={[-0.28, 0.12, 0.05]} scale={[0.7, 0.24, 0.55]}>
        <sphereGeometry args={[0.32, 20, 16]} />
        <meshStandardMaterial color="#e7eef3" roughness={1} />
      </mesh>
      <mesh position={[0.3, 0.1, 0.02]} scale={[0.66, 0.22, 0.5]}>
        <sphereGeometry args={[0.32, 20, 16]} />
        <meshStandardMaterial color="#eceaf2" roughness={1} />
      </mesh>

      <mesh position={[-0.1, 0.28, 0.04]} rotation={[0, 0, 0.04]}>
        <boxGeometry args={[0.13, 0.16, 0.24]} />
        <meshStandardMaterial color="#121218" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0.12, 0.28, 0.02]}>
        <boxGeometry args={[0.13, 0.16, 0.24]} />
        <meshStandardMaterial color="#121218" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[-0.1, 0.2, 0.12]}>
        <boxGeometry args={[0.1, 0.035, 0.12]} />
        <meshStandardMaterial color="#d5d7de" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.12, 0.2, 0.1]}>
        <boxGeometry args={[0.1, 0.035, 0.12]} />
        <meshStandardMaterial color="#d5d7de" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[-0.09, 0.62, 0]} rotation={[0.04, 0, 0.03]}>
        <capsuleGeometry args={[0.055, 0.42, 6, 12]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.48} sheen={0.4} sheenColor="#A9A0C4" />
      </mesh>
      <mesh position={[0.11, 0.62, 0.01]} rotation={[-0.02, 0, -0.02]}>
        <capsuleGeometry args={[0.055, 0.42, 6, 12]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.48} sheen={0.4} sheenColor="#A9A0C4" />
      </mesh>
      <mesh position={[-0.1, 1.02, 0.02]}>
        <capsuleGeometry args={[0.06, 0.28, 4, 10]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.48} />
      </mesh>
      <mesh position={[0.12, 1.0, 0]}>
        <capsuleGeometry args={[0.06, 0.26, 4, 10]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.48} />
      </mesh>

      <mesh geometry={dress} position={[0, 0.98, 0]}>
        <meshPhysicalMaterial color="#d8dae0" metalness={0.92} roughness={0.16} clearcoat={0.7} />
      </mesh>
      <mesh position={[0, 1.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.012, 8, 32]} />
        <meshStandardMaterial color="#A9A0C4" metalness={0.6} roughness={0.3} />
      </mesh>

      <mesh position={[0, 1.58, 0]}>
        <capsuleGeometry args={[0.11, 0.28, 6, 16]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.46} sheen={0.35} sheenColor="#A7C5D8" />
      </mesh>
      <mesh position={[0, 1.86, 0]}>
        <cylinderGeometry args={[0.045, 0.055, 0.16, 16]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.9, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.055, 0.008, 8, 24]} />
        <meshStandardMaterial color="#e8e8ea" metalness={1} roughness={0.15} />
      </mesh>

      <mesh position={[-0.28, 1.42, 0.02]} rotation={[0.2, 0, 0.55]}>
        <capsuleGeometry args={[0.04, 0.28, 4, 10]} />
        <meshStandardMaterial color="#16161c" roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[-0.4, 1.18, 0.08]} rotation={[0.4, 0.2, 0.9]}>
        <capsuleGeometry args={[0.032, 0.22, 4, 10]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.42} />
      </mesh>
      <mesh position={[0.24, 1.38, 0.04]} rotation={[0.15, 0, -0.18]}>
        <capsuleGeometry args={[0.038, 0.32, 4, 10]} />
        <meshStandardMaterial color="#16161c" roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[0.3, 1.12, 0.08]} rotation={[0.1, 0, -0.08]}>
        <capsuleGeometry args={[0.03, 0.2, 4, 10]} />
        <meshPhysicalMaterial color="#f3efe8" roughness={0.42} />
      </mesh>

      <group position={[0, 2.18, 0]} rotation={[0.06, -0.2, -0.05]}>
        <mesh>
          <sphereGeometry args={[0.4, 48, 48]} />
          <meshPhysicalMaterial
            color="#f6f1ea"
            roughness={0.38}
            metalness={0.02}
            sheen={0.55}
            sheenColor="#A9A0C4"
            clearcoat={0.18}
          />
        </mesh>
        <mesh position={[0, 0.02, -0.12]} scale={[1.05, 1.18, 0.95]}>
          <sphereGeometry args={[0.44, 32, 32]} />
          <meshStandardMaterial color="#121218" roughness={0.42} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.22, 0.16]} scale={[0.95, 0.42, 0.7]}>
          <sphereGeometry args={[0.34, 24, 16]} />
          <meshStandardMaterial color="#0e0e14" roughness={0.35} metalness={0.2} />
        </mesh>
        <mesh position={[-0.34, -0.55, 0.02]} rotation={[0.08, 0, 0.18]}>
          <capsuleGeometry args={[0.07, 0.85, 4, 10]} />
          <meshStandardMaterial color="#101016" roughness={0.4} metalness={0.15} />
        </mesh>
        <mesh position={[0.32, -0.62, -0.02]} rotation={[0.04, 0, -0.12]}>
          <capsuleGeometry args={[0.075, 0.95, 4, 10]} />
          <meshStandardMaterial color="#14141c" roughness={0.38} metalness={0.22} />
        </mesh>
        <mesh position={[0.18, 0.28, 0.22]} scale={[0.18, 0.5, 0.12]}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#c5c8d0" metalness={0.7} roughness={0.25} />
        </mesh>

        {[
          [-1, -0.02],
          [1, 0.02],
        ].map(([side, y]) => (
          <group key={side} position={[side * 0.14, 0.04 + y, 0.3]}>
            <mesh scale={[0.13, 0.16, 0.07]}>
              <sphereGeometry args={[1, 20, 16]} />
              <meshPhysicalMaterial color="#fbfbfb" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.05]} scale={[0.055, 0.07, 0.03]}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial color="#A9A0C4" roughness={0.25} />
            </mesh>
            <mesh position={[0, 0, 0.075]} scale={[0.028, 0.036, 0.02]}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial color="#09090C" />
            </mesh>
            <mesh position={[0.02, 0.03, 0.09]} scale={0.018}>
              <sphereGeometry args={[1, 8, 8]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.1, 0.02]} rotation={[0.4, 0, 0]} scale={[0.14, 0.06, 0.05]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshPhysicalMaterial color="#f6f1ea" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 1, 0.45]}>
              <torusGeometry args={[0.105, 0.012, 8, 24]} />
              <meshStandardMaterial color="#141418" />
            </mesh>
          </group>
        ))}

        <mesh position={[0, -0.08, 0.36]} scale={[0.035, 0.05, 0.03]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshPhysicalMaterial color="#f6f1ea" roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.2, 0.32]} scale={[0.09, 0.035, 0.05]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshPhysicalMaterial color="#8e84a8" roughness={0.22} clearcoat={1} metalness={0.15} />
        </mesh>
        <mesh position={[0.16, -0.12, 0.3]} scale={0.018}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#2a2433" />
        </mesh>
        <mesh position={[0.42, -0.02, 0.08]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#e6e7eb" metalness={1} roughness={0.15} />
        </mesh>
      </group>

      <Wing geometry={wing} side={1} pose={pose} reduced={reduced} />
      <Wing geometry={wing} side={-1} pose={pose} reduced={reduced} />
      <Halo
        position={pose === 'closing' ? [0.16, 2.82, -0.08] : [0, 2.72, 0]}
        speed={pose === 'closing' ? -0.42 : undefined}
        reduced={reduced}
      />
      <Pearls reduced={reduced} />
      <pointLight position={[0, 2.7, 0.4]} intensity={8} distance={5} color="#A7C5D8" />
    </group>
  )
}
