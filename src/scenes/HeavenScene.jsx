import { models } from '../data/models.js'
import CloudField from './CloudField.jsx'
import ModelSwitch from './FittedModel.jsx'
import Rig from './Rig.jsx'
import SceneSlot from './SceneSlot.jsx'
import Starfield from './Starfield.jsx'

function Diagram() {
  return (
    <group position={[0.2, 0.4, -1.2]} rotation={[0.4, 0.2, 0.3]}>
      <mesh>
        <torusGeometry args={[2.15, 0.004, 8, 120]} />
        <meshBasicMaterial color="#BFC1C8" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[1.2, 0.4, 0.2]}>
        <torusGeometry args={[1.55, 0.003, 8, 100]} />
        <meshBasicMaterial color="#A9A0C4" transparent opacity={0.28} />
      </mesh>
    </group>
  )
}

function HeavenWorld({ pointer, compact, reduced }) {
  return (
    <>
      <color attach="background" args={['#4f6682']} />
      <fog attach="fog" args={['#4f6682', 8, 18]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#F1F0ED" />
      <directionalLight position={[-4, 2, -2]} intensity={1.6} color="#A9A0C4" />
      <directionalLight position={[1, 2, -4]} intensity={1.3} color="#A7C5D8" />
      <Starfield />
      <CloudField reduced={reduced} opacityScale={0.68} />
      <Diagram />
      <Rig pointer={pointer} reduced={reduced} origin={compact ? [0, 0.55, 8.4] : [0.15, 0.4, 8]} lookAt={compact ? [0, 0.7, 0] : [0.35, 0.45, 0]} />
      <group
        position={compact ? [0, 0.8, 0] : [1.15, 0.33, 0]}
        rotation={[0, -0.45, 0]}
        scale={compact ? 0.21 : 0.72}
      >
        <ModelSwitch url={models.angel} height={compact ? 2.45 : 2} halo float reduced={reduced} />
      </group>
    </>
  )
}

export default function HeavenScene({ pointer, compact, reduced }) {
  return (
    <SceneSlot
      className="heaven__scene"
      eager
      reduced={reduced}
      camera={{ position: [0.15, 0.4, 8], fov: 30, near: 0.1, far: 40 }}
    >
      <HeavenWorld pointer={pointer} compact={compact} reduced={reduced} />
    </SceneSlot>
  )
}
