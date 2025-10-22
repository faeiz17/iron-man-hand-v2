import React, { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Cylinder, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Texture creation functions (called outside render)
const createMetallicTexture = (brightness = 120) => {
    const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
    const ctx = canvas.getContext('2d')
    
  for (let i = 0; i < 512; i++) {
    for (let j = 0; j < 512; j++) {
      const noise = Math.random() * 20
      const wave = Math.sin(i * 0.02) * 15 + Math.cos(j * 0.02) * 15
      const b = brightness + noise + wave
      ctx.fillStyle = `rgb(${b}, ${b}, ${b})`
      ctx.fillRect(i, j, 1, 1)
    }
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
  ctx.lineWidth = 2
  for (let i = 0; i < 30; i++) {
      ctx.beginPath()
    ctx.moveTo(Math.random() * 512, Math.random() * 512)
    ctx.lineTo(Math.random() * 512, Math.random() * 512)
      ctx.stroke()
    }
    
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 2)
  return texture
}

const createCircuitTexture = (color = '#00FF88') => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#050510'
  ctx.fillRect(0, 0, 512, 512)

  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.globalAlpha = 0.5
  for (let i = 0; i < 30; i++) {
      ctx.beginPath()
    ctx.moveTo(Math.random() * 512, 0)
    let x = Math.random() * 512
    let y = 0
    while (y < 512) {
      x += Math.random() * 60 - 30
      y += Math.random() * 50 + 20
      ctx.lineTo(x, y)
    }
      ctx.stroke()
    }
    
  ctx.fillStyle = color
  ctx.globalAlpha = 1
  for (let i = 0; i < 60; i++) {
      ctx.beginPath()
    ctx.arc(Math.random() * 512, Math.random() * 512, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    
    const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    return texture
}

const createHologramTexture = (color = '#00BFFF') => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
 
  // Colorful background instead of black
  const bgGradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 350)
  bgGradient.addColorStop(0, '#4a2a5a')
  bgGradient.addColorStop(0.5, '#2a1a4a')
  bgGradient.addColorStop(1, '#1a0a3a')
  ctx.fillStyle = bgGradient
  ctx.fillRect(0, 0, 512, 512)
 
  const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 200)
  gradient.addColorStop(0, color)
  gradient.addColorStop(0.5, 'rgba(0, 191, 255, 0.5)')
  gradient.addColorStop(1, 'rgba(100, 50, 150, 0.2)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 512)

  ctx.strokeStyle = color
  ctx.lineWidth = 1
  ctx.globalAlpha = 0.2
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath()
    ctx.moveTo(0, i)
    ctx.lineTo(512, i)
    ctx.stroke()
  }

  return new THREE.CanvasTexture(canvas)
}

const LabObject = ({ position, scale, color, shape = 'box' }) => {
  const meshRef = useRef()
  const [isDestroyed, setIsDestroyed] = useState(false)
  const velocityRef = useRef([0, 0, 0])

  useFrame(() => {
    if (meshRef.current && isDestroyed) {
      velocityRef.current[1] -= 0.15
      meshRef.current.position.x += velocityRef.current[0]
      meshRef.current.position.y += velocityRef.current[1]
      meshRef.current.position.z += velocityRef.current[2]
      meshRef.current.rotation.x += velocityRef.current[2] * 0.1
      meshRef.current.rotation.z += velocityRef.current[0] * 0.1
      velocityRef.current[0] *= 0.98
      velocityRef.current[2] *= 0.98
      if (meshRef.current.position.y < -10) {
        setIsDestroyed(false)
        meshRef.current.position.set(...position)
        meshRef.current.rotation.set(0, 0, 0)
      }
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    setIsDestroyed(true)
    const blastForce = 0.8
    velocityRef.current = [
      (Math.random() - 0.5) * blastForce,
      Math.random() * blastForce + 0.5,
      (Math.random() - 0.5) * blastForce * 0.5
    ]
  }

  return (
    <mesh ref={meshRef} position={position} scale={scale} onClick={handleClick} castShadow>
      {shape === 'cylinder' && <cylinderGeometry args={[0.5, 0.5, 1, 16]} />}
      {shape === 'sphere' && <sphereGeometry args={[0.6, 16, 16]} />}
      {shape === 'box' && <boxGeometry args={[1, 1, 1]} />}
      <meshStandardMaterial
        color={color}
        metalness={0.9}
        roughness={0.15}
        emissive={color}
        emissiveIntensity={isDestroyed ? 0.6 : 0.35}
      />
    </mesh>
  )
}

const Workstation = ({ position, rotation }) => {
  const metalTex = useMemo(() => createMetallicTexture(100), [])
  
  return (
    <group position={position} rotation={rotation}>
      <Box args={[3, 0.15, 1.5]} position={[0, 0.75, 0]} castShadow>
        <meshStandardMaterial
          map={metalTex}
          metalness={0.95}
          roughness={0.1}
        />
      </Box>

      <Box args={[0.12, 0.75, 0.12]} position={[-1.35, 0.375, -0.65]} castShadow>
        <meshStandardMaterial color="#1a1a2e" metalness={0.95} roughness={0.1} />
      </Box>
      <Box args={[0.12, 0.75, 0.12]} position={[1.35, 0.375, -0.65]} castShadow>
        <meshStandardMaterial color="#1a1a2e" metalness={0.95} roughness={0.1} />
      </Box>
      <Box args={[0.12, 0.75, 0.12]} position={[-1.35, 0.375, 0.65]} castShadow>
        <meshStandardMaterial color="#1a1a2e" metalness={0.95} roughness={0.1} />
      </Box>
      <Box args={[0.12, 0.75, 0.12]} position={[1.35, 0.375, 0.65]} castShadow>
        <meshStandardMaterial color="#1a1a2e" metalness={0.95} roughness={0.1} />
      </Box>

      <Box args={[0.9, 0.55, 0.08]} position={[-0.8, 1.13, 0.65]} castShadow>
        <meshStandardMaterial
          color="#001a4d"
          emissive="#00FF88"
          emissiveIntensity={0.9}
          metalness={0.3}
          roughness={0.7}
        />
      </Box>

      <Box args={[0.9, 0.55, 0.08]} position={[0.8, 1.13, 0.65]} castShadow>
        <meshStandardMaterial
          color="#1a0033"
          emissive="#FF00FF"
          emissiveIntensity={0.9}
          metalness={0.3}
          roughness={0.7}
        />
      </Box>

      <Box args={[0.45, 0.35, 0.45]} position={[0, 0.93, 0]} castShadow>
        <meshStandardMaterial
          color="#0d2f52"
          metalness={0.85}
          roughness={0.2}
          emissive="#00BFFF"
          emissiveIntensity={0.4}
        />
      </Box>

      <Sphere args={[0.08, 16, 16]} position={[0, 1.15, 0]}>
        <meshStandardMaterial
          color="#00BFFF"
          emissive="#00BFFF"
          emissiveIntensity={2}
        />
      </Sphere>
    </group>
  )
}

const LabColumn = ({ position, height }) => {
  const circuitTex = useMemo(() => createCircuitTexture('#00BFFF'), [])
  
  return (
    <group position={position}>
      <Cylinder args={[0.45, 0.45, height, 16]} position={[0, height / 2, 0]} castShadow>
        <meshStandardMaterial
          map={circuitTex}
          metalness={0.7}
          roughness={0.3}
          emissive="#003366"
          emissiveIntensity={0.3}
        />
      </Cylinder>

      {[...Array(5)].map((_, i) => (
        <Torus
          key={i}
          args={[0.5, 0.06, 8, 20]}
          position={[0, (i + 1) * (height / 6), 0]}
          castShadow
        >
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0.05}
            emissive="#FFD700"
            emissiveIntensity={0.5}
          />
        </Torus>
      ))}

      <Sphere args={[0.5, 20, 20]} position={[0, height, 0]} castShadow>
        <meshStandardMaterial
          color="#FFD700"
          metalness={1}
          roughness={0}
          emissive="#FFD700"
          emissiveIntensity={0.7}
        />
      </Sphere>
    </group>
  )
}

const FloatingParticle = ({ position, color, speed }) => {
  const ref = useRef()
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + offset) * 0.5
    }
  })
  
  return (
    <Sphere ref={ref} args={[0.06, 12, 12]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </Sphere>
  )
}

const IronManLab = () => {
  const centerHologramRef = useRef()
  const floorTex = useMemo(() => createMetallicTexture(80), [])
  const wallTex = useMemo(() => createCircuitTexture('#003366'), [])
  const holoTex = useMemo(() => createHologramTexture('#00BFFF'), [])

  useFrame((state) => {
    if (centerHologramRef.current) {
      centerHologramRef.current.rotation.y += 0.008
      centerHologramRef.current.position.y = 3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <>
      <color attach="background" args={['#2a1a3a']} />
      <fog attach="fog" args={['#3a2a4a', 10, 50]} />
      
      <ambientLight intensity={0.25} color="#ffeedd" />
      <directionalLight
        position={[10, 15, 5]}
        intensity={1}
        color="#ffddbb"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight position={[0, 10, 0]} intensity={2} color="#88ccff" distance={25} />
      <pointLight position={[-15, 5, -10]} intensity={1.5} color="#ffbb44" distance={20} />
      <pointLight position={[15, 5, -10]} intensity={1.5} color="#ff6644" distance={20} />
      <pointLight position={[0, 3, 0]} intensity={2.5} color="#aaddff" distance={15} />

      <group>
        <Box args={[50, 0.3, 40]} position={[0, -4, 0]} receiveShadow>
          <meshStandardMaterial
            map={floorTex}
            metalness={0.85}
            roughness={0.2}
          />
        </Box>

        {[...Array(10)].map((_, i) => (
          <Box key={`fx-${i}`} args={[0.08, 0.02, 40]} position={[-20 + i * 4.5, -3.85, 0]}>
            <meshStandardMaterial
              color="#00BFFF"
              emissive="#00BFFF"
              emissiveIntensity={0.5}
            />
          </Box>
        ))}

        {[...Array(8)].map((_, i) => (
          <Box key={`fz-${i}`} args={[50, 0.02, 0.08]} position={[0, -3.85, -15 + i * 5]}>
          <meshStandardMaterial
            color="#00BFFF"
              emissive="#00BFFF"
              emissiveIntensity={0.5}
            />
          </Box>
        ))}

        <Box args={[50, 15, 0.8]} position={[0, 3.5, -20]} castShadow receiveShadow>
          <meshStandardMaterial
            map={wallTex}
            metalness={0.6}
            roughness={0.4}
            emissive="#001a33"
            emissiveIntensity={0.2}
          />
        </Box>

        <Box args={[0.8, 15, 40]} position={[-25, 3.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#0a0f1a"
            metalness={0.6}
            roughness={0.4}
            emissive="#00BFFF"
            emissiveIntensity={0.15}
          />
        </Box>

        <Box args={[0.8, 15, 40]} position={[25, 3.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#0a0f1a"
            metalness={0.6}
            roughness={0.4}
            emissive="#00BFFF"
            emissiveIntensity={0.15}
          />
        </Box>

        <Box args={[50, 0.4, 40]} position={[0, 11, 0]} receiveShadow>
          <meshStandardMaterial
            map={floorTex}
            metalness={0.85}
            roughness={0.2}
          />
        </Box>

        {[...Array(12)].map((_, i) => (
          <Box 
            key={`ceil-${i}`} 
            args={[3.8, 0.25, 3.2]} 
            position={[-21 + (i % 4) * 14, 10.4, -12 + Math.floor(i / 4) * 12]}
            castShadow
          >
            <meshStandardMaterial
              color="#0f1a2e"
              emissive="#00BFFF"
              emissiveIntensity={0.5}
              metalness={0.9}
              roughness={0.15}
            />
          </Box>
        ))}

        {[...Array(8)].map((_, i) => (
          <group key={`light-${i}`} position={[-21 + i * 6, 10.2, 0]}>
            <Cylinder args={[0.4, 0.4, 0.15, 20]}>
              <meshStandardMaterial
                color="#FFD700"
                emissive="#FFD700"
                emissiveIntensity={1.5}
                metalness={0.9}
                roughness={0.1}
              />
            </Cylinder>
            <pointLight position={[0, -0.3, 0]} intensity={1.2} color="#FFD700" distance={12} />
          </group>
        ))}

        <LabColumn position={[-18, 0, -12]} height={11} />
        <LabColumn position={[18, 0, -12]} height={11} />
        <LabColumn position={[-18, 0, 12]} height={11} />
        <LabColumn position={[18, 0, 12]} height={11} />

        <Workstation position={[-12, -3.8, -10]} rotation={[0, Math.PI / 6, 0]} />
        <Workstation position={[12, -3.8, -10]} rotation={[0, -Math.PI / 6, 0]} />
        <Workstation position={[-12, -3.8, 10]} rotation={[0, -Math.PI / 6, 0]} />
        <Workstation position={[12, -3.8, 10]} rotation={[0, Math.PI / 6, 0]} />

        <group ref={centerHologramRef} position={[0, 3, 0]}>
          <Box args={[2.5, 2.5, 0.15]} position={[0, 0, 0]} castShadow>
            <meshStandardMaterial
              map={holoTex}
              emissive="#00BFFF"
              emissiveIntensity={1.2}
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </Box>

          <Box args={[2.4, 2.4, 0.16]} position={[0, 0, 0]}>
            <meshBasicMaterial
              color="#00FFFF"
              wireframe={true}
              transparent
              opacity={0.4}
            />
          </Box>
          
          <pointLight position={[0, 0, 0]} intensity={2} color="#00BFFF" distance={10} />
      </group>

        <Box args={[0.25, 3.5, 2.5]} position={[-23, 2, -5]} castShadow>
          <meshStandardMaterial
            color="#0a0f1a"
            metalness={0.9}
            roughness={0.15}
            emissive="#00FF88"
            emissiveIntensity={0.6}
          />
        </Box>

        <Box args={[0.25, 3.5, 2.5]} position={[23, 2, -5]} castShadow>
          <meshStandardMaterial
            color="#0a0f1a"
            metalness={0.9}
            roughness={0.15}
            emissive="#FF00FF"
            emissiveIntensity={0.6}
          />
        </Box>

        <LabObject position={[-10, 2, -5]} scale={[0.6, 1.2, 0.6]} color="#FF6600" shape="box" />
        <LabObject position={[10, 1.5, -3]} scale={[0.7, 0.8, 0.7]} color="#FFD700" shape="cylinder" />
        <LabObject position={[-8, 3, 2]} scale={[0.8, 0.6, 0.8]} color="#00FF88" shape="sphere" />
        <LabObject position={[8, 2, 3]} scale={[0.9, 0.9, 0.9]} color="#FF00FF" shape="box" />
        <LabObject position={[0, 4, -5]} scale={[0.5, 1.5, 0.5]} color="#00BFFF" shape="cylinder" />
        <LabObject position={[-15, 1, 5]} scale={[1, 0.7, 0.8]} color="#FF4444" shape="sphere" />
        <LabObject position={[15, 2.5, 0]} scale={[0.8, 1, 0.8]} color="#FFAA00" shape="box" />
        <LabObject position={[0, 1, 8]} scale={[0.7, 0.9, 0.7]} color="#00FFFF" shape="cylinder" />

        {[...Array(40)].map((_, i) => (
          <FloatingParticle
            key={i}
            position={[
              (Math.random() - 0.5) * 40,
              Math.random() * 10 + 1,
              (Math.random() - 0.5) * 35 - 5
            ]}
            color={['#00BFFF', '#00FF88', '#FFD700', '#FF6600'][i % 4]}
            speed={0.5 + Math.random() * 0.5}
          />
        ))}
      </group>
    </>
  )
}

export default IronManLab