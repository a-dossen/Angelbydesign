import { useEffect, useState } from 'react'
import { models } from '../data/models.js'
import CloudField from './CloudField.jsx'
import ModelSwitch from './FittedModel.jsx'
import Rig from './Rig.jsx'
import SceneSlot from './SceneSlot.jsx'
import Starfield from './Starfield.jsx'

function useCompact() {
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 800px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 800px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return compact
}

function FinaleWorld({ pointer, compact, reduced }) {
  return (
    <>
      <color attach="background" args={['#09090C']} />
      <fog attach="fog" args={['#09090C', 8, 18]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={2} color="#F1F0ED" />
      <directionalLight position={[-4, 2, -2]} intensity={1.4} color="#A9A0C4" />
      <pointLight position={[2.8, 2.8, 0.6]} intensity={7} distance={8} color="#A7C5D8" />
      <Starfield />
      <CloudField reduced={reduced} opacityScale={0.68} />
      <Rig
        pointer={pointer}
        reduced={reduced}
        origin={compact ? [0, 0.2, 9.2] : [0, 0.3, 8.4]}
        lookAt={compact ? [0, 0.35, 0] : [0.35, 0.4, 0]}
        amount={0.1}
      />
      <group
        position={compact ? [0.25, -0.28, 0] : [1.15, -0.76, -0.15]}
        rotation={[0, compact ? -0.25 : -0.5, 0]}
        scale={compact ? 0.39 : 0.72}
      >
        <ModelSwitch url={models.angel} height={3.2} halo float reduced={reduced} />
      </group>
    </>
  )
}

export default function FinaleScene({ pointer, reduced }) {
  const compact = useCompact()

  return (
    <SceneSlot
      className="garden__scene"
      reduced={reduced}
      camera={{ position: [0.15, 0.3, 8], fov: compact ? 38 : 32, near: 0.1, far: 40 }}
    >
      <FinaleWorld pointer={pointer} compact={compact} reduced={reduced} />
    </SceneSlot>
  )
}
