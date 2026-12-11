import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Rig({
  pointer,
  reduced = false,
  origin = [0, 0.35, 8],
  lookAt = [0.15, 0.35, 0],
  amount = 0.28,
}) {
  useFrame(({ camera }) => {
    const px = reduced || !pointer ? 0 : pointer.current.x
    const py = reduced || !pointer ? 0 : pointer.current.y
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, origin[0] + px * amount, 0.045)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, origin[1] + py * amount * 0.55, 0.045)
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2])
  })
  return null
}
