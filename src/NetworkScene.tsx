import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Component, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import * as THREE from 'three'
import './scene.css'

type NetworkSceneProps = {
  selected: string
  onSelect: (id: string) => void
  reducedMotion: boolean
}

type NodeId = 'workstation' | 'gateway' | 'internet' | 'cloud'

type NetworkNode = {
  id: NodeId
  number: string
  name: string
  description: string
  discovery: string
  color: string
  position: [number, number, number]
}

const nodes: NetworkNode[] = [
  { id: 'workstation', number: '01', name: 'Computer', description: 'The starting point', discovery: 'A request starts on a computer.', color: '#71f1df', position: [-3.45, -0.7, 0] },
  { id: 'gateway', number: '02', name: 'Gateway', description: 'The network gate', discovery: 'A gateway helps requests leave a local network.', color: '#c6f77a', position: [-1.25, 0.32, 0] },
  { id: 'internet', number: '03', name: 'Internet', description: 'The journey', discovery: 'Small pieces of data, called packets, travel across networks.', color: '#8dbbff', position: [1.15, -0.25, 0] },
  { id: 'cloud', number: '04', name: 'Cloud', description: 'A destination', discovery: 'A destination can send an answer back.', color: '#e2adff', position: [3.45, 0.65, 0] },
]

function NodeSymbol({ id, color }: { id: NodeId; color: string }) {
  const material = <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} metalness={0.45} roughness={0.3} />

  if (id === 'workstation') {
    return <group rotation={[0.05, -0.2, 0]}>
      <mesh position={[0, 0.08, 0]}>{material}<boxGeometry args={[0.78, 0.52, 0.09]} /></mesh>
      <mesh position={[0, 0.08, 0.055]}><planeGeometry args={[0.64, 0.38]} /><meshBasicMaterial color="#102b34" /></mesh>
      <mesh position={[0, -0.24, 0]}>{material}<boxGeometry args={[0.08, 0.17, 0.08]} /></mesh>
      <mesh position={[0, -0.34, 0]}>{material}<boxGeometry args={[0.42, 0.05, 0.14]} /></mesh>
    </group>
  }
  if (id === 'gateway') {
    return <group rotation={[0.12, -0.25, 0]}>
      <mesh>{material}<boxGeometry args={[0.66, 0.48, 0.32]} /></mesh>
      <mesh position={[0, 0.04, 0.17]}><planeGeometry args={[0.49, 0.26]} /><meshBasicMaterial color="#203a2d" /></mesh>
      {[-0.15, 0, 0.15].map(x => <mesh key={x} position={[x, 0.04, 0.18]}><circleGeometry args={[0.035, 12]} /><meshBasicMaterial color={color} /></mesh>)}
      <mesh position={[-0.2, 0.33, 0]} rotation={[0, 0, 0.12]}>{material}<boxGeometry args={[0.035, 0.28, 0.035]} /></mesh>
      <mesh position={[0.2, 0.33, 0]} rotation={[0, 0, -0.12]}>{material}<boxGeometry args={[0.035, 0.28, 0.035]} /></mesh>
    </group>
  }
  if (id === 'internet') {
    return <group>
      <mesh><sphereGeometry args={[0.37, 24, 16]} /><meshStandardMaterial color="#12264c" metalness={0.6} roughness={0.35} /></mesh>
      {[0, Math.PI / 3, -Math.PI / 3].map(angle => <mesh key={angle} rotation={[0, angle, 0]}><torusGeometry args={[0.38, 0.012, 6, 48]} /><meshBasicMaterial color={color} /></mesh>)}
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.38, 0.012, 6, 48]} /><meshBasicMaterial color={color} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.19, 0]}><torusGeometry args={[0.33, 0.009, 6, 48]} /><meshBasicMaterial color={color} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.19, 0]}><torusGeometry args={[0.33, 0.009, 6, 48]} /><meshBasicMaterial color={color} /></mesh>
    </group>
  }
  return <group>
    <mesh position={[-0.22, -0.04, 0]}>{material}<sphereGeometry args={[0.23, 20, 16]} /></mesh>
    <mesh position={[0, 0.09, 0]}>{material}<sphereGeometry args={[0.3, 20, 16]} /></mesh>
    <mesh position={[0.25, -0.04, 0]}>{material}<sphereGeometry args={[0.21, 20, 16]} /></mesh>
    <mesh position={[0, -0.15, 0]}>{material}<boxGeometry args={[0.5, 0.2, 0.25]} /></mesh>
  </group>
}

function Orb({ node, active, onSelect, reducedMotion }: { node: NetworkNode; active: boolean; onSelect: (id: string) => void; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const highlighted = active || hovered
  useFrame(({ clock }) => {
    if (reducedMotion) return
    if (group.current) group.current.position.y = node.position[1] + Math.sin(clock.elapsedTime * 0.8 + node.position[0]) * 0.08
    if (ring.current) ring.current.rotation.z += 0.0025
  })

  return <group ref={group} position={node.position}
    onClick={(event) => { event.stopPropagation(); onSelect(node.id) }}
    onPointerOver={(event) => { event.stopPropagation(); setHovered(true) }}
    onPointerOut={() => setHovered(false)}>
    <mesh>
      <sphereGeometry args={[0.83, 32, 24]} />
      <meshPhysicalMaterial color={node.color} transparent opacity={highlighted ? 0.25 : 0.12} roughness={0.3} metalness={0.2} depthWrite={false} />
    </mesh>
    <mesh><sphereGeometry args={[0.72, 32, 24]} /><meshBasicMaterial color="#132341" transparent opacity={0.88} /></mesh>
    <mesh ref={ring} rotation={[0.35, 0.15, 0.3]}><torusGeometry args={[0.88, highlighted ? 0.025 : 0.012, 8, 64]} /><meshBasicMaterial color={node.color} transparent opacity={highlighted ? 1 : 0.65} /></mesh>
    <mesh rotation={[0.95, 0.1, -0.25]}><torusGeometry args={[1.03, 0.008, 6, 64]} /><meshBasicMaterial color={node.color} transparent opacity={highlighted ? 0.7 : 0.3} /></mesh>
    <mesh position={[0.83, 0.36, 0]}><sphereGeometry args={[highlighted ? 0.085 : 0.06, 12, 12]} /><meshBasicMaterial color={node.color} /></mesh>
    <NodeSymbol id={node.id} color={node.color} />
    <pointLight color={node.color} intensity={highlighted ? 3 : 1} distance={3} />
  </group>
}

function Connection({ start, end, color, reducedMotion, offset }: { start: [number, number, number]; end: [number, number, number]; color: string; reducedMotion: boolean; offset: number }) {
  const particle = useRef<THREE.Mesh>(null)
  const from = useMemo(() => new THREE.Vector3(...start), [start])
  const to = useMemo(() => new THREE.Vector3(...end), [end])
  const direction = useMemo(() => to.clone().sub(from), [from, to])
  const middle = useMemo(() => from.clone().add(to).multiplyScalar(0.5), [from, to])
  const rotation = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize()), [direction])
  useFrame(({ clock }) => {
    if (particle.current && !reducedMotion) particle.current.position.copy(from).lerp(to, (clock.elapsedTime * 0.16 + offset) % 1)
  })

  return <group>
    <mesh position={middle} quaternion={rotation}><cylinderGeometry args={[0.008, 0.008, direction.length(), 6]} /><meshBasicMaterial color={color} transparent opacity={0.35} /></mesh>
    <mesh ref={particle} position={from.clone().lerp(to, 0.5)}><sphereGeometry args={[0.045, 10, 10]} /><meshBasicMaterial color={color} /></mesh>
  </group>
}

function Stars() {
  const positions = useMemo(() => {
    const values: number[] = []
    for (let i = 0; i < 120; i++) {
      const random = (n: number) => { const value = Math.sin(n * 127.1 + 13.7) * 43758.5453; return value - Math.floor(value) }
      values.push((random(i) - 0.5) * 12, (random(i + 240) - 0.5) * 6, -1.5 - random(i + 480) * 3)
    }
    return new Float32Array(values)
  }, [])
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial color="#9db9d1" size={0.025} transparent opacity={0.55} sizeAttenuation /></points>
}

function NetworkWorld({ selected, onSelect, reducedMotion }: NetworkSceneProps) {
  const { viewport } = useThree()
  const scale = Math.min(viewport.width / 10.5, viewport.height / 5.2, 1)
  return <group scale={scale}>
    <ambientLight intensity={1.5} />
    <directionalLight position={[2, 5, 8]} intensity={2} />
    <Stars />
    {nodes.slice(0, -1).map((node, index) => <Connection key={node.id} start={node.position} end={nodes[index + 1].position} color={node.color} offset={index / 3} reducedMotion={reducedMotion} />)}
    {nodes.map(node => <Orb key={node.id} node={node} active={selected === node.id} onSelect={onSelect} reducedMotion={reducedMotion} />)}
  </group>
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <div className="network-fallback" role="status">The 3D map couldn’t load, but your adventure can continue! Choose a stop below.</div> : this.props.children
  }
}

export default function NetworkScene({ selected, onSelect, reducedMotion }: NetworkSceneProps) {
  const current = nodes.find(node => node.id === selected) || nodes[0]
  return <section className={`network-scene${reducedMotion ? ' network-scene--reduced-motion' : ''}`} aria-label="Interactive network journey">
    <div className="network-scene__stage">
      <div className="network-scene__stage-top"><span className="network-scene__map-tag"><i /> NETWORK ADVENTURE</span><span className="network-scene__simulation">✦ &nbsp; FICTIONAL SIMULATION</span></div>
      <div className="network-scene__canvas">
        <SceneBoundary><Canvas fallback={<div className="network-fallback" role="status">The 3D map couldn’t load, but your adventure can continue! Choose a stop below.</div>} camera={{ position: [0, 0, 15], fov: 36 }} dpr={[1, 1.5]} frameloop={reducedMotion ? 'demand' : 'always'} gl={{ antialias: true, alpha: true }}>
          <NetworkWorld selected={selected} onSelect={onSelect} reducedMotion={reducedMotion} />
        </Canvas></SceneBoundary>
      </div>
      <div className="network-scene__stage-bottom" aria-hidden="true"><span>✳ &nbsp; FOUR STOPS TO EXPLORE</span><span>CLICK OR TAP A PLANET ↓</span></div>
    </div>
    <div className="network-scene__discovery" aria-live="polite" aria-atomic="true" style={{ '--node-color': current.color } as CSSProperties}>
      <span className="network-scene__discovery-icon" aria-hidden="true">✦</span>
      <div><span className="network-scene__discovery-label">STOP {current.number} · {current.name}</span><p>{current.discovery}</p></div>
    </div>
    <div className="network-scene__controls-heading"><strong>Pick a stop</strong><span>Click or tap a planet, or use these buttons with your keyboard.</span></div>
    <div className="network-scene__controls" role="group" aria-label="Choose a network stop">
      {nodes.map(node => <button key={node.id} type="button" className={`network-scene__node${selected === node.id ? ' is-selected' : ''}`} style={{ '--node-color': node.color } as CSSProperties} aria-pressed={selected === node.id} onClick={() => onSelect(node.id)}>
        <span className="network-scene__node-top"><span className="network-scene__node-number">{node.number}</span><span className="network-scene__node-dot" aria-hidden="true">✦</span></span>
        <span className="network-scene__node-name">{node.name}</span>
        <span className="network-scene__node-description">{node.description}</span>
      </button>)}
    </div>
  </section>
}
