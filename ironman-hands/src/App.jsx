import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import HandDetection from './components/HandDetection'
import IronManHands from './components/IronManHands'
import IronManLab from './components/IronManLab'
import './App.css'

function App() {
  const videoRef = useRef()
  const canvasRef = useRef()
  const [handData, setHandData] = useState({ 
    leftHand: { visible: false, isFist: false, position: [0, 0, 0] },
    rightHand: { visible: false, isFist: false, position: [0, 0, 0] }
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Add some debugging
    console.log('App component mounted')
    setTimeout(() => setIsLoading(false), 2000) // Remove loading after 2 seconds
  }, [])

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
          top: '20px',
          right: '20px',
          width: '300px',
          height: '225px',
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
          pointerEvents: 'none',
          zIndex: 2
        }}
        camera={{ position: [0, 0, 5], fov: 75 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 0)  // Transparent background so we can see the lab
          console.log('Canvas created successfully')
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, 5, 5]} intensity={0.6} color="#00BFFF" />
          <IronManLab />
          <IronManHands handData={handData} />
        </Suspense>
      </Canvas>

      <HandDetection 
        videoRef={videoRef}
        onHandData={setHandData}
      />

      <div className="instructions">
        <h3>Iron Man Lab Experience</h3>
        <ul>
          <li>Make fists to see Iron Man hands</li>
          <li>Open hands to fire repulsors!</li>
          <li>Your webcam appears in top-right corner</li>
          <li>Allow camera access when prompted</li>
        </ul>
      </div>
    </div>
  )
}

export default App
