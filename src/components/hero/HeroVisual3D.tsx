import React, { useMemo, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function GlassNetworkScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const outerRingRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)

  // Generate connected network nodes on a sphere shell
  const { nodePositions, lineGeometry, particleGeometry } = useMemo(() => {
    const nodes: THREE.Vector3[] = []
    const count = 20
    const radius = 1.72

    // Golden spiral distribution for balanced aesthetic nodes
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      nodes.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius
        )
      )
    }

    const linePoints: number[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.65) {
          linePoints.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          )
        }
      }
    }

    const lGeo = new THREE.BufferGeometry()
    lGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePoints, 3)
    )

    // Subtle ambient particles around the sphere
    const pCount = 70
    const pPositions = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      const r = 2.0 + Math.random() * 1.15
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pPositions[i * 3 + 2] = r * Math.cos(phi)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))

    return { nodePositions: nodes, lineGeometry: lGeo, particleGeometry: pGeo }
  }, [])

  useFrame((state, delta) => {
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.08
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.12
      outerRingRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.08
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.18
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.05
    }
  })

  return (
    <>
      <ambientLight intensity={1.35} color="#ffffff" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-5, -3, 3]} intensity={0.9} color="#38bdf8" />
      <pointLight position={[2, 2, 3]} intensity={1.4} color="#2563eb" />

      <group ref={groupRef}>
        {/* Central Translucent Glass Sphere */}
        <mesh>
          <sphereGeometry args={[1.22, 64, 64]} />
          <meshPhysicalMaterial
            color="#eef6ff"
            roughness={0.08}
            metalness={0.02}
            transmission={0.82}
            thickness={0.75}
            ior={1.42}
            transparent
            opacity={0.88}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Inner Luminous Core */}
        <mesh>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#2563eb"
            emissiveIntensity={0.45}
            roughness={0.25}
            transparent
            opacity={0.32}
          />
        </mesh>

        {/* Subtle Inner Wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.24, 1]} />
          <meshBasicMaterial
            color="#60a5fa"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Connected Network Lines */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#2563eb" transparent opacity={0.28} />
        </lineSegments>

        {/* Network Nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 3 === 0 ? 0.055 : 0.038, 16, 16]} />
            <meshStandardMaterial
              color={idx % 4 === 0 ? '#7c3aed' : '#2563eb'}
              emissive={idx % 4 === 0 ? '#7c3aed' : '#0ea5e9'}
              emissiveIntensity={0.65}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Luminous Orbital Rings */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[1.95, 0.012, 16, 120]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} />
        </mesh>

        <mesh ref={innerRingRef} rotation={[-Math.PI / 3.2, -0.35, 0]}>
          <torusGeometry args={[1.55, 0.01, 16, 100]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Ambient Floating Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.038}
          color="#2563eb"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  )
}

const CssGlassFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="animate-glass-slow glass-sphere-card relative flex h-64 w-64 items-center justify-center rounded-full sm:h-80 sm:w-80">
      <div className="h-32 w-32 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#0EA5E9]/20 to-[#7C3AED]/20 blur-md" />
      <div className="absolute inset-6 rounded-full border border-[#2563EB]/20" />
      <div className="absolute -inset-6 rounded-full border border-[#0EA5E9]/20" />
    </div>
  </div>
)

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return <CssGlassFallback />
    }
    return this.props.children
  }
}

export const HeroVisual3D: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [webglSupported, setWebglSupported] = useState(true)

  useEffect(() => {
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
    try {
      const testCanvas = document.createElement('canvas')
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
      if (!gl) setWebglSupported(false)
    } catch {
      setWebglSupported(false)
    }
  }, [])

  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[440px] lg:h-[500px]">
      {/* Soft ambient light halo behind the 3D sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(14,165,233,0.12) 45%, rgba(124,58,237,0.06) 75%, transparent 100%)',
        }}
      />

      {/* Soft ambient floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 bottom-4 left-16 h-8 rounded-full bg-[#0A1628]/[0.06] blur-xl"
      />

      {webglSupported ? (
        <WebGLErrorBoundary>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 5.4], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
            className="h-full w-full"
          >
            <GlassNetworkScene reducedMotion={reducedMotion} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <CssGlassFallback />
      )}
    </div>
  )
}
