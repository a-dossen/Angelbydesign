import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Halo from './Halo.jsx'

const modelAvailability = new Map()

function checkModelAvailability(url) {
  if (!modelAvailability.has(url)) {
    const request = fetch(url, { method: 'HEAD' })
      .then((response) => {
        const contentType = response.headers.get('content-type') ?? ''
        return response.ok && !contentType.includes('text/html')
      })
      .catch(() => false)
    modelAvailability.set(url, request)
  }
  return modelAvailability.get(url)
}

export function useModelAvailable(url) {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false
    checkModelAvailability(url).then((available) => {
      if (!cancelled) setStatus(available ? 'ready' : 'missing')
    })
    return () => {
      cancelled = true
    }
  }, [url])

  return status
}

function FloatingGroup({ children, reduced }) {
  const ref = useRef(null)

  useFrame(({ clock }) => {
    if (!ref.current || reduced) return
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.06
  })

  return <group ref={ref}>{children}</group>
}

function FittedModel({ url, height, float, reduced }) {
  const gltf = useGLTF(url)
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true)
    clone.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(clone)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const scale = height / (size.y || 1)
    clone.scale.setScalar(scale)
    clone.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale)
    clone.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = false
        node.receiveShadow = false
      }
    })
    return clone
  }, [gltf, height])

  const model = <primitive object={scene} />
  return float ? <FloatingGroup reduced={reduced}>{model}</FloatingGroup> : model
}

export default function ModelSwitch({ url, height = 3, children, halo = false, float = false, reduced = false }) {
  const status = useModelAvailable(url)
  if (status !== 'ready') return children
  return (
    <Suspense fallback={children}>
      <group>
        <FittedModel url={url} height={height} float={float} reduced={reduced} />
        {halo ? <Halo position={[0, height + 0.08, 0]} reduced={reduced} /> : null}
      </group>
    </Suspense>
  )
}
