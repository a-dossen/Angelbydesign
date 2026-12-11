import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Rig from './Rig.jsx'
import SceneSlot from './SceneSlot.jsx'

function useCompact() {
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 760px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return compact
}

function random01(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}

function makeBladeGeometry() {
  const positions = []
  const colors = []
  const indices = []
  const levels = [
    [0, 0, 0.5],
    [0.28, 0.025, 0.34],
    [0.64, 0.12, 0.18],
    [1, 0.24, 0.015],
  ]
  const shades = ['#28653d', '#488a4c', '#75a957', '#b6c77d']

  for (let plane = 0; plane < 3; plane += 1) {
    const angle = (plane / 3) * Math.PI
    const cosine = Math.cos(angle)
    const sine = Math.sin(angle)
    const offset = positions.length / 3
    levels.forEach(([y, bend, halfWidth], index) => {
      for (const side of [-1, 1]) {
        positions.push(bend * cosine + side * halfWidth * -sine, y, bend * sine + side * halfWidth * cosine)
        const color = new THREE.Color(shades[index])
        colors.push(color.r, color.g, color.b)
      }
    })
    for (let level = 0; level < levels.length - 1; level += 1) {
      const base = offset + level * 2
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function GardenSky() {
  const geometry = useMemo(() => {
    const result = new THREE.SphereGeometry(32, 48, 24)
    const positions = result.attributes.position
    const colors = new Float32Array(positions.count * 3)
    const top = new THREE.Color('#3c574c')
    const horizon = new THREE.Color('#748168')
    const low = new THREE.Color('#365030')
    const color = new THREE.Color()

    for (let index = 0; index < positions.count; index += 1) {
      const elevation = positions.getY(index) / 32
      if (elevation > 0) color.copy(horizon).lerp(top, Math.min(1, elevation * 1.7))
      else color.copy(low).lerp(horizon, Math.min(1, elevation + 1))
      colors.set([color.r, color.g, color.b], index * 3)
    }

    result.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return result
  }, [])

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} />
    </mesh>
  )
}

function Grass({ pointer, compact, reduced }) {
  const ref = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const count = compact ? 5600 : 14000
  const blades = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const angle = random01(index + 11) * Math.PI * 2
        const radius = Math.sqrt(random01(index + 83)) * 11.4
        return {
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius * 0.64 + 1.7,
          height: 0.5 + random01(index + 193) * 0.85,
          width: 0.048 + random01(index + 419) * 0.032,
          phase: random01(index + 733) * Math.PI * 2,
          color: new THREE.Color().setHSL(0.27 + random01(index + 877) * 0.055, 0.35 + random01(index + 991) * 0.22, 0.34 + random01(index + 1201) * 0.2),
        }
      }),
    [count],
  )
  const geometry = useMemo(() => makeBladeGeometry(), [])

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    blades.forEach((blade, index) => mesh.setColorAt(index, blade.color))
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [blades])

  useFrame(({ clock }) => {
    const mesh = ref.current
    if (!mesh) return
    const time = reduced ? 0 : clock.elapsedTime
    const pointerX = reduced ? -3 : pointer.current.x * 7
    const pointerZ = reduced ? 0 : -pointer.current.y * 5 + 1.7
    blades.forEach((blade, index) => {
      const distance = Math.hypot(blade.x - pointerX, blade.z - pointerZ)
      const influence = reduced ? 0 : Math.max(0, 1 - distance / 4.5)
      const breeze = reduced ? 0 : Math.sin(time * 0.9 + blade.phase) * 0.055
      dummy.position.set(blade.x, 0, blade.z)
      dummy.rotation.set(0, blade.phase, breeze + influence * 0.17)
      dummy.scale.set(blade.width, blade.height, blade.width)
      dummy.updateMatrix()
      mesh.setMatrixAt(index, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.9} />
    </instancedMesh>
  )
}

function PetalBurst({ onComplete, reduced }) {
  const ref = useRef(null)
  const startedAt = useRef(null)
  const completed = useRef(false)
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(-0.15, 0.14, -0.12, 0.39, 0, 0.52)
    shape.bezierCurveTo(0.12, 0.39, 0.15, 0.14, 0, 0)
    const result = new THREE.ExtrudeGeometry(shape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.012,
      bevelThickness: 0.01,
      curveSegments: 8,
    })
    result.translate(0, 0, -0.0125)
    return result
  }, [])

  useFrame(({ clock }) => {
    const group = ref.current
    if (!group) return
    if (startedAt.current == null) startedAt.current = clock.elapsedTime
    const elapsed = clock.elapsedTime - startedAt.current
    if (reduced) {
      group.children.forEach((petal, index) => {
        const angle = (index / group.children.length) * Math.PI * 2
        petal.position.set(Math.cos(angle) * 0.28, 0.35, Math.sin(angle) * 0.28)
        petal.rotation.set(0, angle, 0)
        petal.scale.setScalar(0.42)
      })
      return
    }
    if (elapsed >= 1.8) {
      if (!completed.current) {
        completed.current = true
        onComplete()
      }
      return
    }
    group.children.forEach((petal, index) => {
      const angle = (index / group.children.length) * Math.PI * 2
      const progress = elapsed / 1.8
      const radius = progress * (0.28 + (index % 2) * 0.1)
      petal.position.set(Math.cos(angle) * radius, 0.08 + progress * (0.45 + (index % 3) * 0.1), Math.sin(angle) * radius)
      petal.rotation.set(progress * 2, angle + progress * (index % 2 ? 3 : -3), progress * 2.5)
      petal.scale.setScalar(Math.sin(Math.min(1, progress * 2)) * (0.42 + (index % 3) * 0.1))
    })
  })

  return (
    <group ref={ref}>
      {Array.from({ length: 7 }, (_, index) => (
        <mesh key={index} geometry={geometry} castShadow>
          <meshPhysicalMaterial color={index % 2 ? '#f5f4e9' : '#e8eef0'} roughness={0.32} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

function Flower({ flower, pointer, reduced }) {
  const ref = useRef(null)
  const bloomRef = useRef(null)
  const hovered = useRef(false)
  const [burstId, setBurstId] = useState(0)
  const flowerGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.bezierCurveTo(-0.15, 0.14, -0.12, 0.39, 0, 0.52)
    shape.bezierCurveTo(0.12, 0.39, 0.15, 0.14, 0, 0)
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.012,
      bevelThickness: 0.01,
      curveSegments: 8,
    })
    geometry.translate(0, 0, -0.0125)
    return geometry
  }, [])
  const petals = flower.kind === 'lily' ? 6 : flower.kind === 'daisy' ? 11 : 5
  const petalScale = flower.kind === 'lily' ? 0.9 : flower.kind === 'daisy' ? 0.54 : 0.38
  const petalColor = flower.kind === 'lily' ? '#fffdf5' : flower.kind === 'daisy' ? '#f7f6ed' : flower.color
  const height = flower.kind === 'lily' ? 1.35 : flower.kind === 'daisy' ? 0.8 : 0.62

  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = reduced ? 0 : clock.elapsedTime
    const sway = Math.sin(time * 0.8 + flower.phase) * (reduced ? 0 : 0.035)
    const lean = reduced ? 0 : pointer.current.x * 0.018 + Math.sin(time * 0.55 + flower.phase) * 0.022
    ref.current.rotation.z = sway + lean
    ref.current.rotation.x = pointer.current.y * (reduced ? 0 : 0.018)
    const target = hovered.current ? 1.08 : 1
    const current = ref.current.scale.x
    const next = THREE.MathUtils.damp(current, target, 8, 1 / 60)
    ref.current.scale.setScalar(next)
    if (bloomRef.current) {
      bloomRef.current.rotation.y = Math.sin(time * 0.45 + flower.phase) * 0.035
    }
  })

  function burst(event) {
    event.stopPropagation()
    setBurstId((id) => id + 1)
  }

  return (
    <group
      ref={ref}
      position={[flower.x, 0, flower.z]}
      rotation={[0, flower.rotation, 0]}
      onPointerOver={(event) => {
        event.stopPropagation()
        hovered.current = true
      }}
      onPointerOut={() => {
        hovered.current = false
      }}
      onClick={burst}
    >
      <mesh position={[0, height * 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.03, height, 7]} />
        <meshStandardMaterial color="#578455" roughness={0.84} />
      </mesh>
      <mesh position={[-0.11, height * 0.35, 0.015]} rotation={[0.25, 0.3, -0.55]} scale={[0.17, 0.055, 0.035]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#53814b" roughness={0.78} />
      </mesh>
      <mesh position={[0.1, height * 0.57, -0.015]} rotation={[-0.2, 0.4, 0.6]} scale={[0.15, 0.05, 0.03]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#68965a" roughness={0.78} />
      </mesh>
      <group ref={bloomRef} position={[0, height, 0]}>
        {Array.from({ length: petals }, (_, index) => (
          <mesh
            key={index}
            geometry={flowerGeometry}
            position={[0, flower.kind === 'lily' ? -0.03 : 0, 0]}
            rotation={[0, 0, (index / petals) * Math.PI * 2]}
            scale={[petalScale, petalScale, petalScale]}
            castShadow
          >
            <meshPhysicalMaterial
              color={petalColor}
              roughness={0.28}
              metalness={0.025}
              clearcoat={0.45}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
        <mesh position={[0, 0.04, 0.025]} scale={flower.kind === 'lily' ? [0.1, 0.1, 0.07] : [0.075, 0.075, 0.05]} castShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color={flower.kind === 'lily' ? '#d9b866' : '#d8b55e'} roughness={0.48} />
        </mesh>
        {flower.kind === 'lily' && (
          <group>
            {Array.from({ length: 5 }, (_, index) => (
              <mesh
                key={index}
                position={[Math.cos(index * 1.25) * 0.1, 0.15, Math.sin(index * 1.25) * 0.08]}
                rotation={[0, index * 1.25, -0.17]}
              >
                <capsuleGeometry args={[0.012, 0.2, 3, 6]} />
                <meshStandardMaterial color="#f0d47a" roughness={0.45} />
              </mesh>
            ))}
          </group>
        )}
      </group>
      {burstId > 0 && <PetalBurst key={burstId} onComplete={() => setBurstId(0)} reduced={reduced} />}
    </group>
  )
}

function Flowers({ pointer, compact, reduced }) {
  const flowers = useMemo(() => {
    const count = compact ? 15 : 27
    return Array.from({ length: count }, (_, index) => {
      const angle = random01(index + 1801) * Math.PI * 2
      const radius = 3.2 + Math.sqrt(random01(index + 1901)) * 5
      const kinds = ['daisy', 'wildflower', 'lily', 'daisy', 'wildflower']
      return {
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius * 0.58 + 2.4,
        rotation: random01(index + 2003) * Math.PI * 2,
        phase: random01(index + 2111) * Math.PI * 2,
        kind: kinds[index % kinds.length],
        color: ['#f5f1e8', '#e6e9f4', '#d8cde9', '#fbf7ef'][index % 4],
      }
    })
  }, [compact])

  return flowers.map((flower, index) => (
    <Flower key={index} flower={flower} pointer={pointer} reduced={reduced} />
  ))
}

function Dew({ compact, reduced }) {
  const ref = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const count = compact ? 24 : 54
  const positions = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        x: (random01(index + 2281) - 0.5) * 15,
        z: random01(index + 2381) * 8 + 1,
        y: 0.04 + random01(index + 2481) * 0.5,
        scale: 0.025 + random01(index + 2581) * 0.026,
      })),
    [count],
  )

  useFrame(({ clock }) => {
    if (!ref.current) return
    positions.forEach((drop, index) => {
      dummy.position.set(drop.x, drop.y + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.45 + index) * 0.01), drop.z)
      dummy.scale.setScalar(drop.scale)
      dummy.updateMatrix()
      ref.current.setMatrixAt(index, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshPhysicalMaterial color="#d9eff0" roughness={0.08} metalness={0.08} clearcoat={1} />
    </instancedMesh>
  )
}

function Butterfly({ index, reduced }) {
  const ref = useRef(null)
  const leftWing = useRef(null)
  const rightWing = useRef(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = reduced ? index * 0.5 : clock.elapsedTime * 0.12 + index * 0.39
    const phase = ((time + index * 0.17) % 1.4) / 1.4
    ref.current.visible = !reduced && phase < 0.9
    ref.current.position.set(Math.sin(time * 2 + index) * 5.2, 2.6 + Math.sin(time * 3.1 + index) * 0.48, -1.3 + Math.cos(time * 1.4 + index) * 2)
    ref.current.rotation.y = Math.sin(time * 2 + index) * 0.45
    const flap = reduced ? 0 : Math.sin(clock.elapsedTime * 18 + index) * 0.65
    if (leftWing.current) leftWing.current.rotation.y = -0.2 - flap
    if (rightWing.current) rightWing.current.rotation.y = 0.2 + flap
  })

  return (
    <group ref={ref}>
      <mesh scale={[0.025, 0.14, 0.025]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial color="#473a43" roughness={0.7} />
      </mesh>
      <mesh ref={leftWing} position={[-0.09, 0.06, 0]} scale={[0.13, 0.085, 0.025]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshPhysicalMaterial color="#d7bbce" roughness={0.36} metalness={0.12} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={rightWing} position={[0.09, 0.06, 0]} scale={[0.13, 0.085, 0.025]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshPhysicalMaterial color="#d7bbce" roughness={0.36} metalness={0.12} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function WaterRipple({ ripple, reduced }) {
  const ring = useRef(null)
  const pulseSeen = useRef(0)
  const pulseStarted = useRef(-10)

  useFrame(({ clock }) => {
    if (!ring.current) return
    if (reduced) {
      ring.current.visible = false
      return
    }
    if (ripple.current !== pulseSeen.current) {
      pulseSeen.current = ripple.current
      pulseStarted.current = clock.elapsedTime
      ring.current.visible = true
    }
    const elapsed = clock.elapsedTime - pulseStarted.current
    if (elapsed < 0 || elapsed > 1.1) {
      ring.current.visible = false
      return
    }
    const progress = elapsed / 1.1
    ring.current.scale.setScalar(0.6 + progress * 0.9)
    ring.current.children[0].material.opacity = (1 - progress) * 0.55
  })

  return (
    <group position={[0, 4.25, -0.4]}>
      <group ref={ring} visible={false} position={[0, 0.12, 0.22]}>
        <mesh>
          <torusGeometry args={[2.8, 0.012, 8, 96]} />
          <meshBasicMaterial color="#d9efff" transparent opacity={0.55} depthWrite={false} />
        </mesh>
      </group>
    </group>
  )
}

function World({ pointer, ripple, compact, reduced }) {
  const ground = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(200, 200)
    return geometry
  }, [])

  return (
    <>
      <color attach="background" args={['#26372b']} />
      <fog attach="fog" args={['#506149', 11, 25]} />
      <GardenSky />
      <ambientLight intensity={0.58} color="#d9e2c9" />
      <hemisphereLight args={['#f5e6c1', '#1b3423', 1.15]} />
      <directionalLight
        position={[-5, 9, 4]}
        intensity={3.1}
        color="#ffe4b1"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-far={22}
      />
      <pointLight position={[2.4, 5, 1]} intensity={3.2} distance={13} color="#bfdcf2" />
      <Environment resolution={compact ? 64 : 96} frames={1}>
        <Lightformer form="rect" intensity={5} color="#d9eaf4" position={[0, 7, -4]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={4} color="#f5dcae" position={[-7, 3, 2]} scale={[4, 5, 1]} />
        <Lightformer form="rect" intensity={5} color="#f3fbff" position={[0, 4, 8]} scale={[9, 2, 1]} />
        <Lightformer form="ring" intensity={2.4} color="#b9d8e8" position={[6, 4, 1]} scale={2.2} />
      </Environment>
      <mesh geometry={ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 2]} receiveShadow>
        <meshStandardMaterial color="#284632" roughness={0.98} />
      </mesh>
      <Grass pointer={pointer} compact={compact} reduced={reduced} />
      <Flowers pointer={pointer} compact={compact} reduced={reduced} />
      <Dew compact={compact} reduced={reduced} />
      {!reduced && Array.from({ length: compact ? 2 : 4 }, (_, index) => (
        <Butterfly key={index} index={index} reduced={reduced} />
      ))}
      <WaterRipple ripple={ripple} reduced={reduced} />
      <Rig
        pointer={pointer}
        reduced={reduced}
        origin={compact ? [0, 5.7, 15] : [0, 5.2, 14]}
        lookAt={[0, 1.5, 0]}
        amount={compact ? 0.04 : 0.08}
      />
    </>
  )
}

export default function GardenScene({ pointer, ripple, reduced }) {
  const compact = useCompact()

  return (
    <SceneSlot
      className="garden__scene"
      reduced={reduced}
      shadows="variance"
      camera={{ position: [0, 5.2, 14], fov: compact ? 46 : 42, near: 0.1, far: 50 }}
      fallback={<div className="garden__scene-fallback" aria-hidden="true" />}
    >
      <World pointer={pointer} ripple={ripple} compact={compact} reduced={reduced} />
    </SceneSlot>
  )
}
