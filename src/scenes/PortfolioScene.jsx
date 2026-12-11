import CloudField, { portfolioClouds } from './CloudField.jsx'
import Rig from './Rig.jsx'
import SceneSlot from './SceneSlot.jsx'
import Starfield from './Starfield.jsx'

export default function PortfolioScene({ pointer, reduced }) {
  return (
    <SceneSlot
      className="portfolio__scene"
      reduced={reduced}
      camera={{ position: [0, 0.2, 7.2], fov: 38, near: 0.1, far: 40 }}
    >
      <color attach="background" args={['#0c0c11']} />
      <fog attach="fog" args={['#0c0c11', 7, 16]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 4]} intensity={1.4} color="#F1F0ED" />
      <Starfield count={280} radius={10} />
      <CloudField clouds={portfolioClouds} reduced={reduced} />
      <Rig pointer={pointer} reduced={reduced} origin={[0, 0.2, 7.2]} lookAt={[0, 0, 0]} amount={0.18} />
    </SceneSlot>
  )
}
