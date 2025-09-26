import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import BlasterEffect from './BlasterEffect'

const IronManHand = ({ position, isFist, isLeft, visible }) => {
  const handRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (handRef.current && visible) {
      // Fix inverted movement - mirror X position for natural tracking
      const correctedPosition = [
        -position[0], // Mirror X axis
        position[1],  // Keep Y as is
        position[2]   // Keep Z as is
      ]
      
      // Extremely smooth animation to eliminate all shaking
      handRef.current.position.lerp(new THREE.Vector3(...correctedPosition), 0.02)
      
      // Remove the hover animation that causes extra movement
      // handRef.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.02
      
      // Better hand orientation based on left/right
      if (isLeft) {
        handRef.current.rotation.set(0, 0.3, 0.1)
      } else {
        handRef.current.rotation.set(0, -0.3, -0.1)
      }
    }

    // Smoother glow effect animation
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 1.5) * 0.2
    }
  })

  // Create larger, more realistic Iron Man hand geometry
  const handGeometry = useMemo(() => {
    const geometry = new THREE.BoxGeometry(0.8, 1.6, 0.4) // Much bigger
    return geometry
  }, [])

  const fingerGeometry = useMemo(() => {
    return new THREE.BoxGeometry(0.12, 0.6, 0.12) // Bigger fingers
  }, [])

  const thumbGeometry = useMemo(() => {
    return new THREE.BoxGeometry(0.1, 0.5, 0.1) // Bigger thumb
  }, [])

  if (!visible || !isFist) return null

  return (
    <group ref={handRef} position={position}>
      {/* Main hand/palm - larger and more detailed */}
      <mesh geometry={handGeometry}>
        <meshStandardMaterial 
          color="#DC143C" 
          metalness={0.7}
          roughness={0.3}
          emissive="#220000"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Knuckle details */}
      <mesh position={[0, 0.6, 0.15]}>
        <boxGeometry args={[0.7, 0.2, 0.1]} />
        <meshStandardMaterial 
          color="#B22222"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Fingers - positioned better and bigger */}
      {[...Array(4)].map((_, i) => (
        <group key={i}>
          {/* Main finger segment */}
          <mesh 
            geometry={fingerGeometry}
            position={[-0.24 + i * 0.16, 0.9, 0]}
          >
            <meshStandardMaterial 
              color="#DC143C" 
              metalness={0.7}
              roughness={0.3}
              emissive="#220000"
              emissiveIntensity={0.1}
            />
          </mesh>
          {/* Finger joint */}
          <mesh position={[-0.24 + i * 0.16, 1.2, 0]}>
            <boxGeometry args={[0.1, 0.3, 0.1]} />
            <meshStandardMaterial 
              color="#DC143C" 
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Thumb - more realistic positioning */}
      <group>
        <mesh 
          geometry={thumbGeometry}
          position={[0.5, 0.2, 0.1]}
          rotation={[0, 0, Math.PI / 4]}
        >
          <meshStandardMaterial 
            color="#DC143C" 
            metalness={0.7}
            roughness={0.3}
            emissive="#220000"
            emissiveIntensity={0.1}
          />
        </mesh>
        {/* Thumb joint */}
        <mesh position={[0.6, 0.4, 0.1]}>
          <boxGeometry args={[0.08, 0.25, 0.08]} />
          <meshStandardMaterial 
            color="#DC143C" 
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Arc Reactor / Power Source - bigger and brighter */}
      <Sphere ref={glowRef} args={[0.15]} position={[0, 0, 0.25]}>
        <meshStandardMaterial 
          color="#00BFFF"
          emissive="#0080FF"
          emissiveIntensity={2}
          transparent
          opacity={0.9}
        />
      </Sphere>

      {/* Reactor ring */}
      <mesh position={[0, 0, 0.26]}>
        <torusGeometry args={[0.18, 0.03, 8, 16]} />
        <meshStandardMaterial 
          color="#FFD700"
          metalness={1}
          roughness={0}
          emissive="#FFD700"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Gold accents - bigger and more detailed */}
      <mesh position={[0, -0.4, 0.18]}>
        <boxGeometry args={[0.7, 0.15, 0.08]} />
        <meshStandardMaterial 
          color="#FFD700"
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Wrist detail */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.35, 0.4, 0.3, 16]} />
        <meshStandardMaterial 
          color="#B22222"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Side panels */}
      <mesh position={[0.3, -0.2, 0]}>
        <boxGeometry args={[0.1, 1.2, 0.3]} />
        <meshStandardMaterial 
          color="#FFD700"
          metalness={1}
          roughness={0}
        />
      </mesh>
      <mesh position={[-0.3, -0.2, 0]}>
        <boxGeometry args={[0.1, 1.2, 0.3]} />
        <meshStandardMaterial 
          color="#FFD700"
          metalness={1}
          roughness={0}
        />
      </mesh>
    </group>
  )
}

const IronManHands = ({ handData }) => {
  return (
    <>
      {/* Left Hand */}
      <IronManHand
        position={handData.leftHand.position}
        isFist={handData.leftHand.isFist}
        isLeft={true}
        visible={handData.leftHand.visible}
      />

      {/* Right Hand */}
      <IronManHand
        position={handData.rightHand.position}
        isFist={handData.rightHand.isFist}
        isLeft={false}
        visible={handData.rightHand.visible}
      />

      {/* Blaster Effects - with corrected positions */}
      {handData.leftHand.visible && !handData.leftHand.isFist && (
        <BlasterEffect 
          position={[-handData.leftHand.position[0], handData.leftHand.position[1], handData.leftHand.position[2]]}
          active={true}
        />
      )}
      
      {handData.rightHand.visible && !handData.rightHand.isFist && (
        <BlasterEffect 
          position={[-handData.rightHand.position[0], handData.rightHand.position[1], handData.rightHand.position[2]]}
          active={true}
        />
      )}
    </>
  )
}

export default IronManHands
