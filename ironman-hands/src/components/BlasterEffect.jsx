import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const BlasterEffect = ({ position, active, color = 'mark50' }) => {
  const pointsRef = useRef()
  const particlesRef = useRef()
  const beamRef = useRef()

  // Color schemes for different suits
  const colorSchemes = {
    mark50: { beam: '#00BFFF', core: '#0080FF', particle: '#00BFFF' },
    mark42: { beam: '#FF6600', core: '#FF3300', particle: '#FF6600' },
    mark46: { beam: '#FFAA00', core: '#FF8800', particle: '#FFAA00' },
    mark85: { beam: '#FF6600', core: '#FF3300', particle: '#FF6600' },
    bleeding: { beam: '#FF0000', core: '#AA0000', particle: '#FF0000' }
  }

  const colors = colorSchemes[color] || colorSchemes.mark50

  // Create advanced particle system with multiple layers
  const particleCount = 150
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    const ages = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Start particles at hand position with smooth spread pattern
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 0.12
      positions[i3] = Math.cos(angle) * radius
      positions[i3 + 1] = Math.sin(angle) * radius
      positions[i3 + 2] = 0

      // Smooth velocity - reduced variation for less jitter
      velocities[i3] = (Math.random() - 0.5) * 0.08
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.08
      velocities[i3 + 2] = Math.random() * 0.4 + 0.2 // Forward motion

      // Varying particle sizes
      sizes[i] = Math.random() * 0.12 + 0.06
      ages[i] = 0
    }

    return { positions, velocities, sizes, ages }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current || !active) return

    const positions = pointsRef.current.geometry.attributes.position.array
    const velocities = particles.velocities
    const sizes = pointsRef.current.geometry.attributes.size.array
    const ages = particles.ages

    // Update particle positions and lifetimes
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      
      // Update age
      ages[i] += 0.02

      // Move particles with reduced acceleration for smoother motion
      velocities[i3 + 2] += 0.002  // Reduced gravity effect from 0.01
      positions[i3] += velocities[i3]
      positions[i3 + 1] += velocities[i3 + 1]
      positions[i3 + 2] += velocities[i3 + 2]

      // Fade and shrink particles smoothly
      const lifespan = ages[i] / 1.5
      if (lifespan > 1) {
        // Reset particle smoothly
        const angle = Math.random() * Math.PI * 2
        const radius = Math.random() * 0.12
        positions[i3] = Math.cos(angle) * radius
        positions[i3 + 1] = Math.sin(angle) * radius
        positions[i3 + 2] = 0
        velocities[i3] = (Math.random() - 0.5) * 0.08
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.08
        velocities[i3 + 2] = Math.random() * 0.4 + 0.2
        ages[i] = 0
      }

      // Size variation based on age (smooth fade)
      sizes[i] = particles.sizes[i] * (1 - lifespan * 0.8)
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.geometry.attributes.size.needsUpdate = true
  })

  if (!active) return null

  return (
    <group position={position}>
      {/* Main energy beam - central core */}
      <mesh ref={beamRef}>
        <cylinderGeometry args={[0.08, 0.12, 4, 16]} />
        <meshStandardMaterial
          color={colors.core}
          emissive={colors.core}
          emissiveIntensity={3}
          transparent
          opacity={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Outer energy shell */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 4, 16]} />
        <meshStandardMaterial
          color={colors.beam}
          emissive={colors.beam}
          emissiveIntensity={2}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Central energy sphere - most intense */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={colors.beam}
          emissiveIntensity={4}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Pulsing energy core */}
      <mesh position={[0, 0, 0]} scale={[1 + Math.sin(Date.now() * 0.005) * 0.3, 1 + Math.sin(Date.now() * 0.005) * 0.3, 1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={colors.beam}
          emissive={colors.beam}
          emissiveIntensity={5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Particle system for dynamic effect */}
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
          color={colors.particle}
          size={0.1}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
        />
      </points>

      {/* Expanding energy rings */}
      {[...Array(4)].map((_, i) => (
        <mesh 
          key={i} 
          position={[0, 0, i * 0.6]} 
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1 + i * 0.3, 1 + i * 0.3, 1]}
        >
          <torusGeometry args={[0.3 + i * 0.15, 0.03, 16, 24]} />
          <meshStandardMaterial
            color={colors.beam}
            emissive={colors.beam}
            emissiveIntensity={2 - i * 0.4}
            transparent
            opacity={0.6 - i * 0.12}
          />
        </mesh>
      ))}

      {/* Spiral energy bands - realistic blast effect */}
      {[...Array(3)].map((_, i) => (
        <mesh 
          key={`spiral-${i}`}
          position={[0, 0, 0]}
          rotation={[0, 0, (Date.now() * 0.01 + i * 0.5)]}
        >
          <torusGeometry args={[0.2 + i * 0.1, 0.02, 8, 32]} />
          <meshStandardMaterial
            color={colors.particle}
            emissive={colors.beam}
            emissiveIntensity={1.5}
            transparent
            opacity={0.4 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

export default BlasterEffect
