import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const MassiveBlast = ({ active, position = [0, 0, 0] }) => {
  const blastRef = useRef()
  const innerBlastRef = useRef()
  const shockwaveRef = useRef()
  const shockwave2Ref = useRef()
  const shockwave3Ref = useRef()
  const particlesRef = useRef()
  const sparksRef = useRef()
  const debrisRef = useRef()
  const fireballRef = useRef()
  const plasmaRef = useRef()
  const emberRef = useRef()
  const smokeRef = useRef()
  const lightningRef = useRef()
  const timeRef = useRef(0)
  const wasActiveRef = useRef(false)

  // Main explosion particles - 2000 particles
  const particles = useMemo(() => {
    const particleCount = 2000
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    const colors = new Float32Array(particleCount * 3)
    const lifetimes = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI
      const radius = 0.2 + Math.random() * 0.3

      positions[i3] = Math.sin(elevation) * Math.cos(angle) * radius
      positions[i3 + 1] = Math.cos(elevation) * radius
      positions[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * radius

      const speed = Math.random() * 3 + 1.5
      velocities[i3] = Math.sin(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.cos(elevation) * speed * 1.2
      velocities[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.5 + 0.2
      lifetimes[i] = Math.random() * 0.5 + 0.5

      const colorType = Math.random()
      if (colorType < 0.25) {
        colors[i3] = 0; colors[i3 + 1] = 0.8; colors[i3 + 2] = 1
      } else if (colorType < 0.5) {
        colors[i3] = 1; colors[i3 + 1] = 0.6; colors[i3 + 2] = 0
      } else if (colorType < 0.75) {
        colors[i3] = 1; colors[i3 + 1] = 0.9; colors[i3 + 2] = 0
      } else {
        colors[i3] = 1; colors[i3 + 1] = 1; colors[i3 + 2] = 1
      }
    }
    return { positions, velocities, sizes, colors, lifetimes }
  }, [])

  // Spark particles - 800 fast streaks
  const sparks = useMemo(() => {
    const sparkCount = 800
    const positions = new Float32Array(sparkCount * 3)
    const velocities = new Float32Array(sparkCount * 3)
    const sizes = new Float32Array(sparkCount)
    const colors = new Float32Array(sparkCount * 3)

    for (let i = 0; i < sparkCount; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = (Math.random() - 0.5) * Math.PI * 0.6
      
      positions[i3] = 0; positions[i3 + 1] = 0; positions[i3 + 2] = 0

      const speed = Math.random() * 4 + 3
      velocities[i3] = Math.cos(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.sin(elevation) * speed * 0.5
      velocities[i3 + 2] = Math.cos(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.2 + 0.08

      const sparkType = Math.random()
      if (sparkType < 0.5) {
        colors[i3] = 1; colors[i3 + 1] = 0.85; colors[i3 + 2] = 0
      } else {
        colors[i3] = 1; colors[i3 + 1] = 1; colors[i3 + 2] = 1
      }
    }
    return { positions, velocities, sizes, colors }
  }, [])

  // Debris chunks - 400 pieces
  const debris = useMemo(() => {
    const debrisCount = 400
    const positions = new Float32Array(debrisCount * 3)
    const velocities = new Float32Array(debrisCount * 3)
    const sizes = new Float32Array(debrisCount)

    for (let i = 0; i < debrisCount; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI
      
      positions[i3] = 0; positions[i3 + 1] = 0; positions[i3 + 2] = 0

      const speed = Math.random() * 2.5 + 1
      velocities[i3] = Math.sin(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.cos(elevation) * speed * 1.5
      velocities[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.3 + 0.1
    }
    return { positions, velocities, sizes }
  }, [])

  // Fireball particles - 600 hot glowing pieces
  const fireball = useMemo(() => {
    const count = 600
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI
      const radius = 0.4
      
      positions[i3] = Math.sin(elevation) * Math.cos(angle) * radius
      positions[i3 + 1] = Math.cos(elevation) * radius
      positions[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * radius

      const speed = Math.random() * 2 + 0.5
      velocities[i3] = Math.sin(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.cos(elevation) * speed * 0.8
      velocities[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.6 + 0.3
    }
    return { positions, velocities, sizes }
  }, [])

  // Plasma field - 500 particles
  const plasma = useMemo(() => {
    const count = 500
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI
      
      positions[i3] = Math.sin(elevation) * Math.cos(angle) * 0.3
      positions[i3 + 1] = Math.cos(elevation) * 0.3
      positions[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * 0.3

      const speed = Math.random() * 1.5 + 0.3
      velocities[i3] = Math.sin(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.cos(elevation) * speed
      velocities[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.4 + 0.2
    }
    return { positions, velocities, sizes }
  }, [])

  // Embers - 300 glowing hot particles
  const embers = useMemo(() => {
    const count = 300
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI * 0.5
      
      positions[i3] = 0; positions[i3 + 1] = 0; positions[i3 + 2] = 0

      const speed = Math.random() * 1.5 + 0.5
      velocities[i3] = Math.cos(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.random() * 2 + 1
      velocities[i3 + 2] = Math.cos(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.25 + 0.1
    }
    return { positions, velocities, sizes }
  }, [])

  // Smoke particles - 400 expanding dark particles
  const smoke = useMemo(() => {
    const count = 400
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI
      
      positions[i3] = Math.sin(elevation) * Math.cos(angle) * 0.5
      positions[i3 + 1] = Math.cos(elevation) * 0.5
      positions[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * 0.5

      const speed = Math.random() * 1 + 0.2
      velocities[i3] = Math.sin(elevation) * Math.cos(angle) * speed
      velocities[i3 + 1] = Math.cos(elevation) * speed * 0.3
      velocities[i3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed

      sizes[i] = Math.random() * 0.8 + 0.4
    }
    return { positions, velocities, sizes }
  }, [])

  // Lightning bolts data
  const lightning = useMemo(() => {
    const boltCount = 20
    const bolts = []
    for (let i = 0; i < boltCount; i++) {
      const angle = (Math.PI * 2 * i) / boltCount
      bolts.push({
        angle,
        length: Math.random() * 8 + 6,
        offset: Math.random() * Math.PI * 2
      })
    }
    return bolts
  }, [])

  useFrame((state, delta) => {
    if (active && !wasActiveRef.current) {
      timeRef.current = 0
      wasActiveRef.current = true
      console.log('💥💥💥 NUCLEAR-LEVEL BLAST DETONATED! 💥💥💥')
    }

    if (!active && wasActiveRef.current) {
      wasActiveRef.current = false
      timeRef.current = 0
      
      // Reset all particle systems
      const resetParticles = (ref, data) => {
        if (ref.current) {
          const positions = ref.current.geometry.attributes.position.array
          for (let i = 0; i < data.positions.length; i++) {
            positions[i] = data.positions[i]
          }
          ref.current.geometry.attributes.position.needsUpdate = true
        }
      }

      resetParticles(particlesRef, particles)
      resetParticles(sparksRef, sparks)
      resetParticles(debrisRef, debris)
      resetParticles(fireballRef, fireball)
      resetParticles(plasmaRef, plasma)
      resetParticles(emberRef, embers)
      resetParticles(smokeRef, smoke)
    }

    if (!active) return

    timeRef.current += delta
    const t = timeRef.current

    // Main blast sphere - rapid expansion
    if (blastRef.current) {
      const scale = 1 + t * 12
      blastRef.current.scale.set(scale, scale, scale)
      blastRef.current.material.opacity = Math.max(0, 1.5 - t * 2)
    }

    // Inner energy core
    if (innerBlastRef.current) {
      const scale = 1 + t * 10
      innerBlastRef.current.scale.set(scale, scale, scale)
      innerBlastRef.current.material.opacity = Math.max(0, 1.2 - t * 2.2)
    }

    // Triple shockwave system
    if (shockwaveRef.current) {
      const scale = 1 + t * 18
      shockwaveRef.current.scale.set(scale, scale, scale)
      shockwaveRef.current.material.opacity = Math.max(0, 1 - t * 1.5)
      shockwaveRef.current.rotation.z += delta * 2
    }

    if (shockwave2Ref.current) {
      const scale = 1 + t * 15
      shockwave2Ref.current.scale.set(scale, scale, scale)
      shockwave2Ref.current.material.opacity = Math.max(0, 0.9 - t * 1.3)
      shockwave2Ref.current.rotation.x += delta * 3
    }

    if (shockwave3Ref.current) {
      const scale = 1 + t * 20
      shockwave3Ref.current.scale.set(scale, scale, scale)
      shockwave3Ref.current.material.opacity = Math.max(0, 0.8 - t * 1.2)
      shockwave3Ref.current.rotation.y += delta * 2.5
    }

    // Main particles with complex physics
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array
      const velocities = particles.velocities

      for (let i = 0; i < particles.positions.length / 3; i++) {
        const i3 = i * 3
        const lifetime = particles.lifetimes[i]
        
        positions[i3] += velocities[i3] * delta * 60
        positions[i3 + 1] += velocities[i3 + 1] * delta * 60 - delta * 6
        positions[i3 + 2] += velocities[i3 + 2] * delta * 60
        
        velocities[i3] *= 0.97
        velocities[i3 + 1] *= 0.97
        velocities[i3 + 2] *= 0.97
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
      particlesRef.current.material.opacity = Math.max(0, 1 - t * 0.7)
    }

    // Sparks - fast streaking particles
    if (sparksRef.current) {
      const positions = sparksRef.current.geometry.attributes.position.array
      const velocities = sparks.velocities

      for (let i = 0; i < sparks.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 80
        positions[i3 + 1] += velocities[i3 + 1] * delta * 80 - delta * 10
        positions[i3 + 2] += velocities[i3 + 2] * delta * 80
        
        velocities[i3] *= 0.94
        velocities[i3 + 1] *= 0.94
        velocities[i3 + 2] *= 0.94
      }

      sparksRef.current.geometry.attributes.position.needsUpdate = true
      sparksRef.current.material.opacity = Math.max(0, 1 - t * 1.5)
    }

    // Debris chunks
    if (debrisRef.current) {
      const positions = debrisRef.current.geometry.attributes.position.array
      const velocities = debris.velocities

      for (let i = 0; i < debris.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 35
        positions[i3 + 1] += velocities[i3 + 1] * delta * 35 - delta * 8
        positions[i3 + 2] += velocities[i3 + 2] * delta * 35
        
        velocities[i3] *= 0.95
        velocities[i3 + 1] *= 0.95
        velocities[i3 + 2] *= 0.95
      }

      debrisRef.current.geometry.attributes.position.needsUpdate = true
      debrisRef.current.rotation.x += delta * 3
      debrisRef.current.rotation.y += delta * 4
      debrisRef.current.material.opacity = Math.max(0, 0.9 - t * 0.6)
    }

    // Fireball expansion
    if (fireballRef.current) {
      const positions = fireballRef.current.geometry.attributes.position.array
      const velocities = fireball.velocities

      for (let i = 0; i < fireball.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 45
        positions[i3 + 1] += velocities[i3 + 1] * delta * 45 - delta * 4
        positions[i3 + 2] += velocities[i3 + 2] * delta * 45
        
        velocities[i3] *= 0.96
        velocities[i3 + 1] *= 0.96
        velocities[i3 + 2] *= 0.96
      }

      fireballRef.current.geometry.attributes.position.needsUpdate = true
      fireballRef.current.material.opacity = Math.max(0, 1 - t * 0.9)
    }

    // Plasma field
    if (plasmaRef.current) {
      const positions = plasmaRef.current.geometry.attributes.position.array
      const velocities = plasma.velocities

      for (let i = 0; i < plasma.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 40
        positions[i3 + 1] += velocities[i3 + 1] * delta * 40
        positions[i3 + 2] += velocities[i3 + 2] * delta * 40
        
        velocities[i3] *= 0.98
        velocities[i3 + 1] *= 0.98
        velocities[i3 + 2] *= 0.98
      }

      plasmaRef.current.geometry.attributes.position.needsUpdate = true
      plasmaRef.current.rotation.y += delta * 5
      plasmaRef.current.material.opacity = Math.max(0, 0.8 - t * 1.1)
    }

    // Embers rising
    if (emberRef.current) {
      const positions = emberRef.current.geometry.attributes.position.array
      const velocities = embers.velocities

      for (let i = 0; i < embers.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 25
        positions[i3 + 1] += velocities[i3 + 1] * delta * 30
        positions[i3 + 2] += velocities[i3 + 2] * delta * 25
        
        velocities[i3] *= 0.99
        velocities[i3 + 2] *= 0.99
      }

      emberRef.current.geometry.attributes.position.needsUpdate = true
      emberRef.current.material.opacity = Math.max(0, 1 - t * 1.3)
    }

    // Smoke billowing
    if (smokeRef.current) {
      const positions = smokeRef.current.geometry.attributes.position.array
      const velocities = smoke.velocities

      for (let i = 0; i < smoke.positions.length / 3; i++) {
        const i3 = i * 3
        positions[i3] += velocities[i3] * delta * 20
        positions[i3 + 1] += velocities[i3 + 1] * delta * 20 + delta * 2
        positions[i3 + 2] += velocities[i3 + 2] * delta * 20
      }

      smokeRef.current.geometry.attributes.position.needsUpdate = true
      smokeRef.current.material.opacity = Math.max(0, 0.6 - t * 0.5)
      
      const sizes = smokeRef.current.geometry.attributes.size.array
      for (let i = 0; i < sizes.length; i++) {
        sizes[i] += delta * 0.5
      }
      smokeRef.current.geometry.attributes.size.needsUpdate = true
    }

    // Lightning bolts pulsing
    if (lightningRef.current) {
      lightningRef.current.children.forEach((bolt, i) => {
        const pulseIntensity = Math.sin(t * 10 + i * 0.5) * 0.3 + 0.7
        const opacity = Math.max(0, (1 - t * 2) * pulseIntensity)
        
        // Traverse children (segments) and update their opacity
        if (bolt.children) {
          bolt.children.forEach(segment => {
            if (segment.material) {
              segment.material.opacity = opacity
            }
          })
        }
      })
    }
  })

  if (!active) return null

  const [centerX, centerY, centerZ] = position

  return (
    <group position={[centerX, centerY, centerZ]}>
      {/* Blinding white core */}
      <mesh ref={blastRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner cyan energy */}
      <mesh ref={innerBlastRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#00EEFF"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Hot plasma layers */}
      <mesh scale={[1.8, 1.8, 1.8]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#FF6600"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh scale={[2.2, 2.2, 2.2]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#FFAA00"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Triple shockwave system */}
      <mesh ref={shockwaveRef}>
        <torusGeometry args={[2, 0.5, 16, 64]} />
        <meshBasicMaterial
          color="#FFFF00"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={shockwave2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.45, 16, 64]} />
        <meshBasicMaterial
          color="#00FFFF"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={shockwave3Ref} rotation={[0, Math.PI / 3, Math.PI / 3]}>
        <torusGeometry args={[2.5, 0.4, 16, 64]} />
        <meshBasicMaterial
          color="#FF00FF"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Multiple angled shockwaves */}
      {[...Array(16)].map((_, i) => (
        <mesh
          key={`shock-${i}`}
          rotation={[
            (Math.PI / 12) * i,
            (Math.PI / 10) * i,
            (Math.PI / 8) * i
          ]}
        >
          <torusGeometry args={[1.8, 0.25, 12, 48]} />
          <meshBasicMaterial
            color={['#FF0000', '#FF6600', '#FFFF00', '#00FF00'][i % 4]}
            transparent
            opacity={0.7}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Main particle explosion */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.positions.length / 3}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={particles.sizes.length}
            array={particles.sizes}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particles.colors.length / 3}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.3}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
          vertexColors={true}
        />
      </points>

      {/* Sparks */}
      <points ref={sparksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={sparks.positions.length / 3}
            array={sparks.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={sparks.sizes.length}
            array={sparks.sizes}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-color"
            count={sparks.colors.length / 3}
            array={sparks.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
          vertexColors={true}
        />
      </points>

      {/* Debris */}
      <points ref={debrisRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={debris.positions.length / 3}
            array={debris.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={debris.sizes.length}
            array={debris.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#444444"
          size={0.25}
          transparent
          opacity={1}
          sizeAttenuation={true}
        />
      </points>

      {/* Fireball */}
      <points ref={fireballRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={fireball.positions.length / 3}
            array={fireball.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={fireball.sizes.length}
            array={fireball.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#FF3300"
          size={0.4}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
        />
      </points>

      {/* Plasma field */}
      <points ref={plasmaRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={plasma.positions.length / 3}
            array={plasma.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={plasma.sizes.length}
            array={plasma.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00FFFF"
          size={0.35}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
        />
      </points>

      {/* Embers */}
      <points ref={emberRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={embers.positions.length / 3}
            array={embers.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={embers.sizes.length}
            array={embers.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#FF6600"
          size={0.2}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          sizeAttenuation={true}
        />
      </points>

      {/* Smoke */}
      <points ref={smokeRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={smoke.positions.length / 3}
            array={smoke.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={smoke.sizes.length}
            array={smoke.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#222222"
          size={0.6}
          transparent
          opacity={1}
          sizeAttenuation={true}
        />
      </points>

      {/* Expanding energy spheres */}
      {[...Array(20)].map((_, i) => (
        <mesh 
          key={`sphere-${i}`} 
          scale={[1 + i * 0.8, 1 + i * 0.8, 1 + i * 0.8]}
        >
          <sphereGeometry args={[1.5, 24, 24]} />
          <meshBasicMaterial
            color={['#00BFFF', '#FF8800', '#FFFF00', '#FF00FF', '#00FF00'][i % 5]}
            wireframe={true}
            transparent
            opacity={0.5 - i * 0.022}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Energy beams radiating outward */}
      {[...Array(24)].map((_, i) => {
        const angle = (Math.PI * 2 * i) / 24
        const elevation = (Math.PI / 6) * (i % 3 - 1)
        return (
          <mesh
            key={`beam-${i}`}
            rotation={[elevation, angle, 0]}
            position={[
              Math.cos(angle) * Math.cos(elevation) * 2.5,
              Math.sin(elevation) * 2.5,
              Math.sin(angle) * Math.cos(elevation) * 2.5
            ]}
          >
            <cylinderGeometry args={[0.12, 0.6, 15, 12]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#FF6600' : '#00FFFF'}
              transparent
              opacity={0.8}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}

      {/* Vertical energy pillars */}
      {[...Array(12)].map((_, i) => {
        const angle = (Math.PI * 2 * i) / 12
        return (
          <mesh
            key={`pillar-${i}`}
            position={[Math.cos(angle) * 2, 0, Math.sin(angle) * 2]}
          >
            <cylinderGeometry args={[0.25, 0.25, 18, 16]} />
            <meshBasicMaterial
              color={['#00FFFF', '#FFFF00', '#FF00FF'][i % 3]}
              transparent
              opacity={0.7}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}

      {/* Plasma ribbons and trails */}
      {[...Array(16)].map((_, i) => (
        <mesh
          key={`ribbon-${i}`}
          rotation={[
            (Math.PI / 8) * i,
            (Math.PI / 6) * i,
            (Math.PI / 10) * i
          ]}
        >
          <torusGeometry args={[3.5, 0.18, 12, 48]} />
          <meshBasicMaterial
            color={['#FF0088', '#00FFFF', '#FFFF00', '#00FF88'][i % 4]}
            transparent
            opacity={0.6}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Lightning bolts */}
      <group ref={lightningRef}>
        {lightning.map((bolt, i) => {
          const segments = []
          let x = Math.cos(bolt.angle) * 1
          let y = 0
          let z = Math.sin(bolt.angle) * 1
          
          for (let j = 0; j < 8; j++) {
            const nextX = Math.cos(bolt.angle) * (1 + j * 0.8) + (Math.random() - 0.5) * 0.5
            const nextY = (Math.random() - 0.5) * 0.8
            const nextZ = Math.sin(bolt.angle) * (1 + j * 0.8) + (Math.random() - 0.5) * 0.5
            
            segments.push(
              <mesh
                key={`segment-${j}`}
                position={[(x + nextX) / 2, (y + nextY) / 2, (z + nextZ) / 2]}
                rotation={[
                  Math.atan2(nextY - y, Math.sqrt(Math.pow(nextX - x, 2) + Math.pow(nextZ - z, 2))),
                  Math.atan2(nextZ - z, nextX - x),
                  0
                ]}
              >
                <cylinderGeometry args={[0.08, 0.08, Math.sqrt(Math.pow(nextX - x, 2) + Math.pow(nextY - y, 2) + Math.pow(nextZ - z, 2)), 6]} />
                <meshBasicMaterial
                  color="#FFFFFF"
                  transparent
                  opacity={0.9}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            )
            
            x = nextX
            y = nextY
            z = nextZ
          }
          
          return (
            <group key={`bolt-${i}`}>
              {segments}
            </group>
          )
        })}
      </group>

      {/* Concentric energy rings */}
      {[...Array(12)].map((_, i) => (
        <mesh
          key={`ring-${i}`}
          position={[0, 0, 0]}
          rotation={[Math.PI / 2, 0, (Math.PI / 12) * i]}
        >
          <torusGeometry args={[4 + i * 0.5, 0.15, 12, 64]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00FFFF' : '#FFFF00'}
            transparent
            opacity={0.5 - i * 0.03}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Hexagonal shockwave grid */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={`hex-${i}`}
          rotation={[0, (Math.PI / 3) * i, 0]}
        >
          <torusGeometry args={[3, 0.12, 6, 6]} />
          <meshBasicMaterial
            color="#00FF88"
            transparent
            opacity={0.6}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Particle shockwave dome */}
      {[...Array(100)].map((_, i) => {
        const angle = Math.random() * Math.PI * 2
        const elevation = Math.random() * Math.PI
        const radius = 4
        return (
          <mesh
            key={`dome-${i}`}
            position={[
              Math.sin(elevation) * Math.cos(angle) * radius,
              Math.cos(elevation) * radius,
              Math.sin(elevation) * Math.sin(angle) * radius
            ]}
          >
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshBasicMaterial
              color="#FFFFFF"
              transparent
              opacity={0.8}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}

      {/* Spiral energy trails */}
      {[...Array(8)].map((_, i) => {
        const spiralPoints = []
        for (let j = 0; j < 20; j++) {
          const angle = (j / 20) * Math.PI * 4 + (i * Math.PI) / 4
          const radius = (j / 20) * 5 + 1
          spiralPoints.push(
            <mesh
              key={`spiral-${i}-${j}`}
              position={[
                Math.cos(angle) * radius,
                (j / 20) * 6 - 3,
                Math.sin(angle) * radius
              ]}
            >
              <sphereGeometry args={[0.15, 8, 8]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? '#FF00FF' : '#00FFFF'}
                transparent
                opacity={0.7 - j * 0.03}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          )
        }
        return <group key={`spiral-group-${i}`}>{spiralPoints}</group>
      })}

      {/* Explosive wave fronts */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={`wave-${i}`}
          position={[0, 0, 0]}
          scale={[1 + i * 1.2, 1 + i * 1.2, 1 + i * 1.2]}
        >
          <sphereGeometry args={[2.5, 16, 16]} />
          <meshBasicMaterial
            color={['#FF0000', '#FF6600', '#FFFF00', '#00FF00'][i % 4]}
            wireframe={true}
            transparent
            opacity={0.4 - i * 0.04}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Nuclear mushroom cloud effect - rising particles */}
      {[...Array(50)].map((_, i) => {
        const angle = (Math.PI * 2 * i) / 50
        const radius = 1.5 + (i % 5) * 0.3
        return (
          <mesh
            key={`mushroom-${i}`}
            position={[
              Math.cos(angle) * radius,
              3 + (i % 10) * 0.5,
              Math.sin(angle) * radius
            ]}
          >
            <sphereGeometry args={[0.3 + (i % 3) * 0.1, 12, 12]} />
            <meshBasicMaterial
              color="#FF6600"
              transparent
              opacity={0.7}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )
      })}

      {/* Ground impact crater effect */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 6, 64]} />
        <meshBasicMaterial
          color="#FF3300"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, -0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2, 8, 64]} />
        <meshBasicMaterial
          color="#FFAA00"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Ultra intense lighting system */}
      <pointLight 
        position={[0, 0, 0]} 
        intensity={100} 
        color="#FFFFFF" 
        distance={40}
        decay={1.5}
      />
      
      <pointLight 
        position={[0, 0, 0]} 
        intensity={60} 
        color="#00BFFF" 
        distance={35}
        decay={1.5}
      />
      
      <pointLight 
        position={[0, 0, 0]} 
        intensity={60} 
        color="#FF6600" 
        distance={35}
        decay={1.5}
      />
      
      <pointLight 
        position={[0, 0, 0]} 
        intensity={40} 
        color="#FFFF00" 
        distance={30}
        decay={1.5}
      />

      {/* Directional blast lights */}
      {[...Array(12)].map((_, i) => {
        const angle = (Math.PI * 2 * i) / 12
        return (
          <pointLight
            key={`light-${i}`}
            position={[
              Math.cos(angle) * 5,
              0,
              Math.sin(angle) * 5
            ]}
            intensity={20}
            color={['#FF0000', '#00FF00', '#0000FF', '#FFFF00'][i % 4]}
            distance={15}
          />
        )
      })}
    </group>
  )
}

export default MassiveBlast