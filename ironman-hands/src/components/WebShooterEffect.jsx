import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const WebShooterEffect = ({ active, position, color = '#FFFFFF' }) => {
  const webRef = useRef()
  const particlesRef = useRef()
  const timeRef = useRef(0)

  // Web strand particles
  const webParticles = useMemo(() => {
    const count = 150
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const spread = 0.15
      
      positions[i3] = (Math.random() - 0.5) * spread
      positions[i3 + 1] = (Math.random() - 0.5) * spread
      positions[i3 + 2] = 0

      const speed = 1.5 + Math.random() * 0.5
      velocities[i3] = (Math.random() - 0.5) * 0.1
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.1
      velocities[i3 + 2] = -speed

      sizes[i] = Math.random() * 0.15 + 0.05
    }

    return { positions, velocities, sizes }
  }, [])

  useFrame((state, delta) => {
    if (!active) {
      timeRef.current = 0
      if (particlesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array
        for (let i = 0; i < webParticles.positions.length; i++) {
          positions[i] = webParticles.positions[i]
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true
      }
      return
    }

    timeRef.current += delta

    // Animate web particles
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array
      const velocities = webParticles.velocities

      for (let i = 0; i < webParticles.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 40
        positions[i3 + 1] += velocities[i3 + 1] * delta * 40
        positions[i3 + 2] += velocities[i3 + 2] * delta * 40

        // Add some wave motion to web strands
        positions[i3] += Math.sin(timeRef.current * 8 + i * 0.5) * delta * 0.3
        positions[i3 + 1] += Math.cos(timeRef.current * 8 + i * 0.5) * delta * 0.3
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
      particlesRef.current.material.opacity = Math.max(0, 1 - timeRef.current * 1.5)
    }

    // Animate main web beam
    if (webRef.current) {
      webRef.current.scale.z = 1 + timeRef.current * 8
      webRef.current.material.opacity = Math.max(0, 0.8 - timeRef.current * 1.2)
    }
  })

  if (!active) return null

  return (
    <group position={position}>
      {/* Main web beam */}
      <mesh ref={webRef} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.15, 3, 12]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Web strand particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={webParticles.positions.length / 3}
            array={webParticles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={webParticles.sizes.length}
            array={webParticles.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color={color}
          size={0.12}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
        />
      </points>

      {/* Web strands - thin connecting lines */}
      {[...Array(8)].map((_, i) => {
        const angle = (Math.PI * 2 * i) / 8
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.1,
              Math.sin(angle) * 0.1,
              -1
            ]}
            rotation={[Math.PI / 2, 0, angle]}
          >
            <cylinderGeometry args={[0.02, 0.04, 2, 6]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.6}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}

      {/* Glowing core */}
      <mesh>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Point light for web glow */}
      <pointLight
        position={[0, 0, -1]}
        intensity={2}
        color={color}
        distance={5}
      />
    </group>
  )
}

export default WebShooterEffect

