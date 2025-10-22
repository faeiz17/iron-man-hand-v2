import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import HandDetection from './components/HandDetection'
import IronManHands from './components/IronManHands'
import IronManLab from './components/IronManLab'
import UIPanel from './components/UIPanel'
import MassiveBlast from './components/MassiveBlast'
import './App.css'

function App() {
  const videoRef = useRef()
  const canvasRef = useRef()
  const [handData, setHandData] = useState({ 
    leftHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 },
    rightHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 },
    isCrossedForearms: false
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [suitColor, setSuitColor] = useState('mark50')
  const [isPowered, setIsPowered] = useState(false)

  useEffect(() => {
    console.log('App component mounted')
    setTimeout(() => setIsLoading(false), 2000)
  }, [])

  // Check if hands are visible for power indicator
  useEffect(() => {
    const hasBothHands = handData.leftHand.visible && handData.rightHand.visible
    const hasGesture = (handData.leftHand.gesture === 'open' || handData.leftHand.gesture === 'fist') ||
                       (handData.rightHand.gesture === 'open' || handData.rightHand.gesture === 'fist')
    setIsPowered(hasBothHands && hasGesture)
  }, [handData])

  return (
    <div className="app">
      {/* Picture-in-Picture Webcam */}
      <video 
        ref={videoRef}
        className="webcam-pip"
        autoPlay 
        muted 
        playsInline
        style={{
          position: 'absolute',
          top: '380px',
          right: '20px',
          width: '280px',
          height: '210px',
          objectFit: 'cover',
          zIndex: 10,
          border: '3px solid #00BFFF',
          borderRadius: '10px',
          boxShadow: '0 0 20px rgba(0, 191, 255, 0.5)'
        }}
      />
      
      <Canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'auto',
          zIndex: 2
        }}
        camera={{ position: [0, 0, 5], fov: 75 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 0)
          console.log('Canvas created successfully')
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, 5, 5]} intensity={0.6} color="#00BFFF" />
          <IronManLab />
          <IronManHands handData={handData} suitColor={suitColor} />
          <MassiveBlast 
            active={handData.isCrossedForearms} 
            position={[0, 0, 0]}
          />
        </Suspense>
      </Canvas>

      <HandDetection 
        videoRef={videoRef}
        onHandData={setHandData}
      />

      {/* UI Control Panel */}
      <UIPanel 
        handData={handData}
        suitColor={suitColor}
        onSuitColorChange={setSuitColor}
        isPowered={isPowered}
      />


      {/* Loading indicator */}
      {isLoading && (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Initializing Iron Man Lab...</p>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      {/* Crossed Forearms Indicator */}
      {handData.isCrossedForearms && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#FF0000',
          textShadow: '0 0 20px #FF0000, 0 0 40px #FF6600',
          zIndex: 999,
          pointerEvents: 'none',
          animation: 'pulse 0.5s'
        }}>
        </div>
      )}
    </div>
  )
}

export default App
