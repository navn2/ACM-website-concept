import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function AICore() {
  const meshRef = useRef()
  const ringRef = useRef()
  const ring2Ref = useRef()
  const mousePos = useRef({ x: 0, y: 0 })

  useMemo(() => {
    if (typeof window !== 'undefined') {
      const handleMouseMove = (e) => {
        mousePos.current.x = (e.clientX / window.innerWidth - 0.5) * 2
        mousePos.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1
      meshRef.current.position.x = mousePos.current.x * 0.08
      meshRef.current.position.y = mousePos.current.y * 0.08
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.3
      ringRef.current.rotation.y = t * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.2
      ring2Ref.current.rotation.z = t * 0.25
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Main core sphere */}
        <Sphere ref={meshRef} args={[1.4, 64, 64]}>
          <MeshDistortMaterial
            color="#3b82f6"
            emissive="#4c1d95"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.1}
            distort={0.35}
            speed={1.5}
            transparent
            opacity={0.9}
          />
        </Sphere>

        {/* Inner glow sphere */}
        <Sphere args={[1.1, 32, 32]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={1.5}
            transparent
            opacity={0.15}
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Outer halo */}
        <Sphere args={[1.8, 32, 32]}>
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#1d4ed8"
            emissiveIntensity={0.3}
            transparent
            opacity={0.04}
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Orbital ring 1 */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.2, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={2}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Orbital ring 2 */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.6, 0.008, 16, 120]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={2}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Particle dots around sphere */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 1.9
          return (
            <mesh key={i} position={[
              Math.cos(angle) * radius,
              Math.sin(angle * 0.5) * 0.4,
              Math.sin(angle) * radius
            ]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshStandardMaterial
                color="#a78bfa"
                emissive="#a78bfa"
                emissiveIntensity={3}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

function ParticleField() {
  const count = 120
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return arr
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  const pointsRef = useRef()
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color="#6366f1"
        size={0.025}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export default function HeroCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#3b82f6" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[0, 5, -5]} intensity={1} color="#06b6d4" />
        <Stars radius={80} depth={50} count={800} factor={3} saturation={0} fade speed={0.5} />
        <ParticleField />
        <AICore />
      </Canvas>
    </div>
  )
}
