import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const BlasterEffect = ({ position, active }) => {
  const pointsRef = useRef()
  const particlesRef = useRef()

  // Create particle system
  const particleCount = 100
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Start particles at hand position with slight spread
      positions[i3] = (Math.random() - 0.5) * 0.2
      positions[i3 + 1] = (Math.random() - 0.5) * 0.2
      positions[i3 + 2] = 0

      // Random velocities for particle movement
      velocities[i3] = (Math.random() - 0.5) * 0.1
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.1
      velocities[i3 + 2] = Math.random() * 0.5 + 0.2 // Forward motion

      sizes[i] = Math.random() * 0.1 + 0.05
    }

    return { positions, velocities, sizes }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current || !active) return

    const positions = pointsRef.current.geometry.attributes.position.array
    const velocities = particles.velocities

    // Update particle positions
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Move particles
      positions[i3] += velocities[i3]
      positions[i3 + 1] += velocities[i3 + 1]
      positions[i3 + 2] += velocities[i3 + 2]

      // Reset particles that have traveled too far
      if (positions[i3 + 2] > 10) {
        positions[i3] = (Math.random() - 0.5) * 0.2
        positions[i3 + 1] = (Math.random() - 0.5) * 0.2
        positions[i3 + 2] = 0
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
    
    // Update position to follow hand
    pointsRef.current.position.set(...position)
  })

  if (!active) return null

  return (
    <group position={position}>
      {/* Main energy beam */}
      <mesh>
        <cylinderGeometry args={[0.05, 0.1, 3, 8]} />
        <meshStandardMaterial
          color="#00BFFF"
          emissive="#0080FF"
          emissiveIntensity={2}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Core energy ball */}
      <mesh>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#00BFFF"
          emissiveIntensity={3}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Particle system */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={particleCount}
            array={particles.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00BFFF"
          size={0.1}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={false}
        />
      </points>

      {/* Energy rings */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} position={[0, 0, i * 0.5]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3 + i * 0.1, 0.02, 8, 16]} />
          <meshStandardMaterial
            color="#00BFFF"
            emissive="#0080FF"
            emissiveIntensity={1 - i * 0.2}
            transparent
            opacity={0.5 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

export default BlasterEffect
