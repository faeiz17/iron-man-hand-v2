import React, { useRef, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Box, Sphere, Cylinder, Plane } from '@react-three/drei'
import * as THREE from 'three'

const IronManLab = () => {
  const hologramRef = useRef()
  const reactorRef = useRef()
  const particlesRef = useRef()

  // Create a rich Iron Man lab background texture
  const labTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 1024
    const ctx = canvas.getContext('2d')
    
    // Create Iron Man lab gradient background
    const gradient = ctx.createRadialGradient(1024, 512, 100, 1024, 512, 800)
    gradient.addColorStop(0, '#004080')  // Bright blue center
    gradient.addColorStop(0.3, '#002244') // Dark blue
    gradient.addColorStop(0.7, '#001122') // Very dark blue
    gradient.addColorStop(1, '#000011')   // Almost black
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 2048, 1024)
    
    // Add tech grid pattern
    ctx.strokeStyle = '#00BFFF'
    ctx.lineWidth = 1
    ctx.globalAlpha = 0.3
    
    // Vertical lines
    for (let i = 0; i < 20; i++) {
      ctx.beginPath()
      ctx.moveTo(i * 102, 0)
      ctx.lineTo(i * 102, 1024)
      ctx.stroke()
    }
    
    // Horizontal lines
    for (let i = 0; i < 10; i++) {
      ctx.beginPath()
      ctx.moveTo(0, i * 102)
      ctx.lineTo(2048, i * 102)
      ctx.stroke()
    }
    
    // Add some glowing circles for lab equipment
    ctx.globalAlpha = 0.6
    ctx.fillStyle = '#00BFFF'
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.arc(200 + i * 400, 300 + Math.sin(i) * 200, 20, 0, Math.PI * 2)
      ctx.fill()
    }
    
    // Add some rectangular panels
    ctx.globalAlpha = 0.4
    ctx.fillStyle = '#FFD700'
    ctx.fillRect(100, 100, 200, 150)
    ctx.fillRect(1600, 200, 300, 200)
    ctx.fillRect(800, 700, 400, 100)
    
    ctx.globalAlpha = 1.0
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [])

  useFrame((state) => {
    // Animate holographic displays
    if (hologramRef.current) {
      hologramRef.current.rotation.y += 0.01
    }

    // Animate arc reactor
    if (reactorRef.current) {
      reactorRef.current.rotation.z += 0.02
      reactorRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }

    // Animate floating particles
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.005
    }
  })

  return (
    <group>
      {/* Main Iron Man Lab Background */}
      <Plane args={[40, 25]} position={[0, 0, -10]} rotation={[0, 0, 0]}>
        <meshBasicMaterial map={labTexture} transparent opacity={0.9} />
      </Plane>
      
      {/* Secondary background layer for depth */}
      <Plane args={[50, 30]} position={[0, 0, -12]} rotation={[0, 0, 0]}>
        <meshBasicMaterial color="#000511" />
      </Plane>

      {/* Central Arc Reactor Display - positioned to complement the background */}
      <group position={[0, -2, -3]}>
        <Cylinder ref={reactorRef} args={[0.8, 0.8, 0.2, 16]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial
            color="#00BFFF"
            emissive="#0080FF"
            emissiveIntensity={1.2}
            transparent
            opacity={0.8}
          />
        </Cylinder>
        {/* Reactor Core */}
        <Sphere args={[0.25]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#00BFFF"
            emissiveIntensity={3}
          />
        </Sphere>
      </group>

      {/* Floating Energy Particles */}
      <group ref={particlesRef}>
        {[...Array(15)].map((_, i) => (
          <Sphere 
            key={i}
            args={[0.03]} 
            position={[
              (Math.random() - 0.5) * 25,
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 10 - 2
            ]}
          >
            <meshStandardMaterial
              color="#00BFFF"
              emissive="#0080FF"
              emissiveIntensity={2}
              transparent
              opacity={0.9}
            />
          </Sphere>
        ))}
      </group>

      {/* Holographic Display Effects */}
      <group ref={hologramRef} position={[-8, 2, -2]}>
        <Box args={[1.5, 1.5, 0.05]}>
          <meshStandardMaterial
            color="#00FF88"
            emissive="#00AA44"
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </Box>
      </group>

      <group position={[8, 1, -2]}>
        <Box args={[1.5, 1.5, 0.05]}>
          <meshStandardMaterial
            color="#FF6600"
            emissive="#CC4400"
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </Box>
      </group>
    </group>
  )
}

export default IronManLab
