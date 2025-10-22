import React, { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Sphere, Cone } from '@react-three/drei'
import * as THREE from 'three'
import BlasterEffect from './BlasterEffect'
import WebShooterEffect from './WebShooterEffect'

const IronManHand = ({ position, gesture, isLeft, visible, suitColor }) => {
  const handRef = useRef()
  const glowRef = useRef()
  const repulsorRef = useRef()
  const [isShootingWeb, setIsShootingWeb] = useState(false)
  const previousZRef = useRef(position[2])

  // Color schemes for different Iron Man suits
  const colorSchemes = {
    mark50: { primary: '#DC143C', secondary: '#B22222', accent: '#FFD700', glow: '#00BFFF' },
    mark42: { primary: '#AA0000', secondary: '#660000', accent: '#FF9900', glow: '#FF6600' },
    mark46: { primary: '#990000', secondary: '#660000', accent: '#CCAA00', glow: '#FFAA00' },
    mark85: { primary: '#FF4500', secondary: '#CC2200', accent: '#FFD700', glow: '#FF6600' },
    bleeding: { primary: '#8B0000', secondary: '#330000', accent: '#FFD700', glow: '#FF0000' }
  }

  const colors = colorSchemes[suitColor] || colorSchemes.mark50

  useFrame((state) => {
    if (handRef.current && visible) {
      const correctedPosition = [
        position[0],
        position[1],
        position[2]
      ]
      
      // Ultra-smooth position lerp (very slow interpolation)
      handRef.current.position.lerp(new THREE.Vector3(...correctedPosition), 0.008)
      
      // Smooth rotation with slower interpolation
      const targetRotation = isLeft ? 
        new THREE.Euler(0, 0.3, 0.1) : 
        new THREE.Euler(0, -0.3, -0.1)
      
      // Interpolate rotation smoothly
      handRef.current.rotation.x += (targetRotation.x - handRef.current.rotation.x) * 0.01
      handRef.current.rotation.y += (targetRotation.y - handRef.current.rotation.y) * 0.01
      handRef.current.rotation.z += (targetRotation.z - handRef.current.rotation.z) * 0.01

      // Detect forward movement for web shooting (Peace sign gesture)
      if (gesture === 'peace') {
        const zMovement = position[2] - previousZRef.current
        if (zMovement < -0.015) { // Moving forward (toward camera)
          setIsShootingWeb(true)
          setTimeout(() => setIsShootingWeb(false), 800) // Web shot duration
        }
        previousZRef.current = position[2]
      }
    }

    // Enhanced glow animation
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }

    // Repulsor charging effect
    if (repulsorRef.current && gesture === 'open') {
      repulsorRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.05)
    } else if (repulsorRef.current) {
      repulsorRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.05)
    }
  })

  const handGeometry = useMemo(() => {
    return new THREE.BoxGeometry(0.8, 1.6, 0.4)
  }, [])

  const fingerGeometry = useMemo(() => {
    return new THREE.BoxGeometry(0.12, 0.6, 0.12)
  }, [])

  const thumbGeometry = useMemo(() => {
    return new THREE.BoxGeometry(0.1, 0.5, 0.1)
  }, [])

  // Render based on gesture
  if (!visible) return null

  // Show repulsor effect for open hands
  if (gesture === 'open' || gesture === 'point') {
    return (
      <group ref={handRef} position={position}>
        {/* Simplified hand for open gesture */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[0.6, 0.5, 0.3]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.8}
            roughness={0.2}
            emissive={colors.secondary}
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Repulsor palm - Enhanced realistic design */}
        <group ref={repulsorRef}>
          {/* Outer repulsor ring */}
          <mesh position={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial 
              color={colors.accent}
              metalness={1}
              roughness={0}
              emissive={colors.accent}
              emissiveIntensity={0.5}
            />
          </mesh>

          {/* Core charging chamber */}
          <mesh position={[0, 0, 0.35]}>
            <cylinderGeometry args={[0.25, 0.25, 0.1, 24]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial 
              color={colors.glow}
              metalness={0.9}
              roughness={0.1}
              emissive={colors.glow}
              emissiveIntensity={gesture === 'open' ? 3 : 1.5}
            />
          </mesh>

          {/* Central power sphere */}
          <mesh ref={glowRef} position={[0, 0, 0.4]}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial 
              color="#FFFFFF"
              emissive={colors.glow}
              emissiveIntensity={gesture === 'open' ? 4 : 2}
              transparent
              opacity={0.95}
            />
          </mesh>

          {/* Energy rings */}
          {[...Array(3)].map((_, i) => (
            <mesh key={i} position={[0, 0, 0.3 + i * 0.08]} rotation={[0, 0, state => state.clock.elapsedTime * 3]}>
              <torusGeometry args={[0.25 + i * 0.08, 0.02, 16, 24]} />
              <meshStandardMaterial 
                color={colors.glow}
                emissive={colors.glow}
                emissiveIntensity={gesture === 'open' ? 2 : 0.8}
                transparent
                opacity={0.6 - i * 0.1}
              />
            </mesh>
          ))}
        </group>

        {/* Wrist band */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.35, 0.4, 0.3, 24]} />
          <meshStandardMaterial 
            color={colors.secondary}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>
    )
  }

  // Show detailed hand for fist
  if (gesture === 'fist') {
    return (
      <group ref={handRef} position={position}>
        {/* Main hand/palm */}
        <mesh geometry={handGeometry}>
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
            emissive={colors.secondary}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Knuckle details */}
        <mesh position={[0, 0.6, 0.15]}>
          <boxGeometry args={[0.7, 0.2, 0.1]} />
          <meshStandardMaterial 
            color={colors.secondary}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>

        {/* Fingers */}
        {[...Array(4)].map((_, i) => (
          <group key={i}>
            <mesh 
              geometry={fingerGeometry}
              position={[-0.24 + i * 0.16, 0.9, 0]}
            >
              <meshStandardMaterial 
                color={colors.primary}
                metalness={0.7}
                roughness={0.3}
                emissive={colors.secondary}
                emissiveIntensity={0.1}
              />
            </mesh>
            <mesh position={[-0.24 + i * 0.16, 1.2, 0]}>
              <boxGeometry args={[0.1, 0.3, 0.1]} />
              <meshStandardMaterial 
                color={colors.primary}
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}

        {/* Thumb */}
        <mesh 
          geometry={thumbGeometry}
          position={[0.5, 0.2, 0.1]}
          rotation={[0, 0, Math.PI / 4]}
        >
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
            emissive={colors.secondary}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Arc Reactor on palm */}
        <Sphere ref={glowRef} args={[0.15]} position={[0, 0, 0.25]}>
          <meshStandardMaterial 
            color={colors.glow}
            emissive={colors.glow}
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </Sphere>

        {/* Reactor ring */}
        <mesh position={[0, 0, 0.26]}>
          <torusGeometry args={[0.18, 0.03, 8, 16]} />
          <meshStandardMaterial 
            color={colors.accent}
            metalness={1}
            roughness={0}
            emissive={colors.accent}
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Gold accents */}
        <mesh position={[0, -0.4, 0.18]}>
          <boxGeometry args={[0.7, 0.15, 0.08]} />
          <meshStandardMaterial 
            color={colors.accent}
            metalness={1}
            roughness={0}
          />
        </mesh>

        {/* Wrist detail */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.35, 0.4, 0.3, 16]} />
          <meshStandardMaterial 
            color={colors.secondary}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>

        {/* Side panels */}
        <mesh position={[0.3, -0.2, 0]}>
          <boxGeometry args={[0.1, 1.2, 0.3]} />
          <meshStandardMaterial 
            color={colors.accent}
            metalness={1}
            roughness={0}
          />
        </mesh>
        <mesh position={[-0.3, -0.2, 0]}>
          <boxGeometry args={[0.1, 1.2, 0.3]} />
          <meshStandardMaterial 
            color={colors.accent}
            metalness={1}
            roughness={0}
          />
        </mesh>
      </group>
    )
  }

  // Show thumbs up
  if (gesture === 'thumbsup') {
    return (
      <group ref={handRef} position={position}>
        {/* Closed hand */}
        <mesh>
          <boxGeometry args={[0.5, 0.8, 0.3]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Extended thumb */}
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[0.15, 0.8, 0.15]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
            emissive={colors.glow}
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Thumb tip glow */}
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial 
            color={colors.glow}
            emissive={colors.glow}
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>
    )
  }

  // Show peace sign with Spider-Man web shooter
  if (gesture === 'peace') {
    return (
      <group ref={handRef} position={position}>
        {/* Palm */}
        <mesh>
          <boxGeometry args={[0.5, 0.6, 0.3]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Web shooter device on wrist */}
        <mesh position={[0, -0.35, 0.1]}>
          <cylinderGeometry args={[0.12, 0.1, 0.18, 16]} />
          <meshStandardMaterial 
            color="#333333"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Web shooter nozzle */}
        <mesh position={[0, -0.25, 0.2]}>
          <coneGeometry args={[0.06, 0.12, 12]} />
          <meshStandardMaterial 
            color="#1a1a1a"
            metalness={0.95}
            roughness={0.05}
            emissive={isShootingWeb ? "#FFFFFF" : "#000000"}
            emissiveIntensity={isShootingWeb ? 2 : 0}
          />
        </mesh>

        {/* Peace fingers (index and middle) */}
        <mesh position={[-0.15, 0.7, 0]}>
          <boxGeometry args={[0.1, 0.6, 0.1]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0.15, 0.7, 0]}>
          <boxGeometry args={[0.1, 0.6, 0.1]} />
          <meshStandardMaterial 
            color={colors.primary}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Web shooter effect */}
        {isShootingWeb && (
          <WebShooterEffect 
            active={isShootingWeb}
            position={[0, -0.2, 0.25]}
            color="#FFFFFF"
          />
        )}

        {/* Glow when ready to shoot or shooting */}
        <pointLight 
          position={[0, -0.25, 0.25]} 
          intensity={isShootingWeb ? 3 : 0.3}
          color="#FFFFFF" 
          distance={2}
        />
      </group>
    )
  }

  return null
}

const IronManHands = ({ handData, suitColor = 'mark50' }) => {
  return (
    <>
      {/* Left Hand */}
      <IronManHand
        position={handData.leftHand.position}
        gesture={handData.leftHand.gesture}
        isLeft={true}
        visible={handData.leftHand.visible}
        suitColor={suitColor}
      />

      {/* Right Hand */}
      <IronManHand
        position={handData.rightHand.position}
        gesture={handData.rightHand.gesture}
        isLeft={false}
        visible={handData.rightHand.visible}
        suitColor={suitColor}
      />

      {/* Blaster Effects - only for open hands */}
      {handData.leftHand.visible && handData.leftHand.gesture === 'open' && (
        <BlasterEffect 
          position={[handData.leftHand.position[0], handData.leftHand.position[1], handData.leftHand.position[2]]}
          active={true}
          color={suitColor}
        />
      )}
      
      {handData.rightHand.visible && handData.rightHand.gesture === 'open' && (
        <BlasterEffect 
          position={[handData.rightHand.position[0], handData.rightHand.position[1], handData.rightHand.position[2]]}
          active={true}
          color={suitColor}
        />
      )}
    </>
  )
}

export default IronManHands
