import React, { useEffect, useRef } from 'react'
import { Hands } from '@mediapipe/hands'
import { Camera } from '@mediapipe/camera_utils'

const HandDetection = ({ videoRef, onHandData }) => {
  const handsRef = useRef()
  const cameraRef = useRef()
  const previousHandData = useRef({
    leftHand: { visible: false, isFist: false, position: [0, 0, 0] },
    rightHand: { visible: false, isFist: false, position: [0, 0, 0] }
  })

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720 }
        })
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }

        // Initialize MediaPipe Hands
        const hands = new Hands({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
          }
        })

        hands.setOptions({
          maxNumHands: 2,
          modelComplexity: 1,
          minDetectionConfidence: 0.8,  // Even higher confidence
          minTrackingConfidence: 0.9    // Maximum tracking confidence for ultra-stability
        })

        hands.onResults(onResults)
        handsRef.current = hands

        // Initialize camera
        if (videoRef.current) {
          const camera = new Camera(videoRef.current, {
            onFrame: async () => {
              await hands.send({ image: videoRef.current })
            },
            width: 1280,
            height: 720
          })
          cameraRef.current = camera
          camera.start()
        }
      } catch (error) {
        console.error('Error accessing camera:', error)
      }
    }

    startCamera()

    return () => {
      if (cameraRef.current) {
        cameraRef.current.stop()
      }
    }
  }, [videoRef])

  const onResults = (results) => {
    const handData = {
      leftHand: { visible: false, isFist: false, position: [0, 0, 0] },
      rightHand: { visible: false, isFist: false, position: [0, 0, 0] }
    }

    if (results.multiHandLandmarks && results.multiHandedness) {
      results.multiHandLandmarks.forEach((landmarks, index) => {
        const handedness = results.multiHandedness[index].label
        const isFist = detectFist(landmarks)
        
        // Get wrist position (landmark 0) and convert to screen coordinates
        const wrist = landmarks[0]
        const newPosition = [
          (wrist.x - 0.5) * 10, // Convert to 3D space coordinates
          -(wrist.y - 0.5) * 10,
          0
        ]

        // Much more aggressive smoothing to eliminate shaking
        const smoothingFactor = 0.08  // Even lower for ultra-smooth movement
        const handKey = handedness === 'Left' ? 'leftHand' : 'rightHand'
        const prevPos = previousHandData.current[handKey].position
        
        // Calculate distance moved to ignore tiny jitters
        const distance = Math.sqrt(
          Math.pow(newPosition[0] - prevPos[0], 2) +
          Math.pow(newPosition[1] - prevPos[1], 2) +
          Math.pow(newPosition[2] - prevPos[2], 2)
        )
        
        // Only update position if movement is significant enough
        let smoothedPosition = prevPos
        if (distance > 0.05) {  // Ignore movements smaller than 0.05 units
          smoothedPosition = [
            prevPos[0] + (newPosition[0] - prevPos[0]) * smoothingFactor,
            prevPos[1] + (newPosition[1] - prevPos[1]) * smoothingFactor,
            prevPos[2] + (newPosition[2] - prevPos[2]) * smoothingFactor
          ]
        }

        if (handedness === 'Left') {
          handData.leftHand = {
            visible: true,
            isFist,
            position: smoothedPosition
          }
        } else {
          handData.rightHand = {
            visible: true,
            isFist,
            position: smoothedPosition
          }
        }
      })
    }

    // Update previous hand data for next frame
    previousHandData.current = handData

    onHandData(handData)
  }

  const detectFist = (landmarks) => {
    // Simple fist detection based on finger tip positions relative to MCP joints
    // Landmarks: 4=thumb_tip, 8=index_tip, 12=middle_tip, 16=ring_tip, 20=pinky_tip
    // MCP joints: 5=index_mcp, 9=middle_mcp, 13=ring_mcp, 17=pinky_mcp
    
    const fingersClosed = [
      landmarks[8].y > landmarks[5].y, // Index finger
      landmarks[12].y > landmarks[9].y, // Middle finger  
      landmarks[16].y > landmarks[13].y, // Ring finger
      landmarks[20].y > landmarks[17].y, // Pinky finger
    ]

    // Thumb check (different logic due to thumb orientation)
    const thumbClosed = landmarks[4].x > landmarks[3].x

    // Consider it a fist if at least 4 out of 5 fingers are closed
    const closedCount = fingersClosed.filter(Boolean).length + (thumbClosed ? 1 : 0)
    return closedCount >= 4
  }

  return null // This component doesn't render anything visible
}

export default HandDetection
