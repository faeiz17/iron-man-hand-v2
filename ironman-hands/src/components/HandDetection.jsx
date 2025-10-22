import React, { useEffect, useRef } from 'react'
import { Hands } from '@mediapipe/hands'
import { Camera } from '@mediapipe/camera_utils'

const HandDetection = ({ videoRef, onHandData }) => {
  const handsRef = useRef()
  const cameraRef = useRef()
  const previousHandData = useRef({
    leftHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 },
    rightHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 }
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

        // Initialize MediaPipe Hands with enhanced settings
        const hands = new Hands({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
          }
        })

        hands.setOptions({
          maxNumHands: 2,
          modelComplexity: 1,
          minDetectionConfidence: 0.8,
          minTrackingConfidence: 0.9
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

  // Detect fist gesture - closed hand
  const detectFist = (landmarks) => {
    const fingersClosed = [
      landmarks[8].y > landmarks[5].y, // Index finger
      landmarks[12].y > landmarks[9].y, // Middle finger  
      landmarks[16].y > landmarks[13].y, // Ring finger
      landmarks[20].y > landmarks[17].y, // Pinky finger
    ]

    const thumbClosed = landmarks[4].x > landmarks[3].x
    const closedCount = fingersClosed.filter(Boolean).length + (thumbClosed ? 1 : 0)
    return closedCount >= 4
  }

  // Detect open hand - all fingers extended
  const detectOpenHand = (landmarks) => {
    const fingersOpen = [
      landmarks[8].y < landmarks[5].y, // Index finger open
      landmarks[12].y < landmarks[9].y, // Middle finger open
      landmarks[16].y < landmarks[13].y, // Ring finger open
      landmarks[20].y < landmarks[17].y, // Pinky finger open
    ]

    const thumbOpen = landmarks[4].x < landmarks[2].x
    const openCount = fingersOpen.filter(Boolean).length + (thumbOpen ? 1 : 0)
    return openCount >= 4
  }

  // Detect peace sign - index and middle fingers up, others down (also works as Spider-Man web shooter!)
  const detectPeaceSign = (landmarks) => {
    const indexUp = landmarks[8].y < landmarks[5].y
    const middleUp = landmarks[12].y < landmarks[9].y
    const ringDown = landmarks[16].y > landmarks[13].y
    const pinkyDown = landmarks[20].y > landmarks[17].y
    
    // Check if index and middle are apart (V shape)
    const fingerSpacing = Math.abs(landmarks[8].x - landmarks[12].x) > 0.05
    
    return indexUp && middleUp && ringDown && pinkyDown && fingerSpacing
  }

  // Detect thumbs up - thumb extended upward, fingers closed
  const detectThumbsUp = (landmarks) => {
    const thumbUp = landmarks[4].y < landmarks[2].y // Thumb tip above knuckle
    const fingersClosed = [
      landmarks[8].y > landmarks[5].y,
      landmarks[12].y > landmarks[9].y,
      landmarks[16].y > landmarks[13].y,
      landmarks[20].y > landmarks[17].y,
    ].filter(Boolean).length >= 3

    // Thumb should be positioned to the side
    const thumbToTheSide = Math.abs(landmarks[4].x - landmarks[9].x) > 0.08

    return thumbUp && fingersClosed && thumbToTheSide
  }

  // Detect point gesture - index finger extended, others closed
  const detectPointGesture = (landmarks) => {
    const indexExtended = landmarks[8].y < landmarks[5].y
    const othersClosed = [
      landmarks[12].y > landmarks[9].y,
      landmarks[16].y > landmarks[13].y,
      landmarks[20].y > landmarks[17].y,
    ].filter(Boolean).length >= 2

    return indexExtended && othersClosed
  }

  // Detect crossed forearms - both hands close together horizontally
  const detectCrossedForearms = (landmarks1, landmarks2) => {
    if (!landmarks1 || !landmarks2) return false
    
    // Get wrist positions (landmark 0) and middle finger positions (landmark 9)
    const wrist1 = landmarks1[0]
    const wrist2 = landmarks2[0]
    
    // Get middle finger MCP for forearm estimation
    const mcp1 = landmarks1[9]
    const mcp2 = landmarks2[9]
    
    // Both hands should be visible and close to center
    const hand1X = wrist1.x
    const hand2X = wrist2.x
    const hand1Y = wrist1.y
    const hand2Y = wrist2.y
    
    // Check horizontal distance (how close X positions are)
    const horizontalDistance = Math.abs(hand1X - hand2X)
    
    // Check if hands are at similar vertical level (forearms at same height)
    const verticalDistance = Math.abs(hand1Y - hand2Y)
    
    // Check if both hands are somewhat centered (not at screen edges)
    const hand1Centered = hand1X > 0.2 && hand1X < 0.8
    const hand2Centered = hand2X > 0.2 && hand2X < 0.8
    const handsCenteredY = hand1Y > 0.1 && hand1Y < 0.7
    
    // Hands crossed when very close horizontally and at similar Y level
    // horizontalDistance < 0.25 means hands are close (within 25% of screen width)
    // verticalDistance < 0.15 means hands are at similar height
    const isCrossed = 
      horizontalDistance < 0.25 && 
      verticalDistance < 0.15 && 
      hand1Centered && 
      hand2Centered && 
      handsCenteredY
    
    return isCrossed
  }

  // Determine gesture based on hand landmarks
  const determineGesture = (landmarks) => {
    if (detectFist(landmarks)) return 'fist'
    if (detectThumbsUp(landmarks)) return 'thumbsup'
    if (detectPeaceSign(landmarks)) return 'peace'
    if (detectPointGesture(landmarks)) return 'point'
    if (detectOpenHand(landmarks)) return 'open'
    return 'open' // Default to open
  }

  const onResults = (results) => {
    const handData = {
      leftHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 },
      rightHand: { visible: false, gesture: 'open', position: [0, 0, 0], confidence: 0 },
      isCrossedForearms: false
    }

    if (results.multiHandLandmarks && results.multiHandedness) {
      // Check for crossed forearms if both hands are detected
      if (results.multiHandLandmarks.length === 2) {
        const isCrossed = detectCrossedForearms(
          results.multiHandLandmarks[0],
          results.multiHandLandmarks[1]
        )
        handData.isCrossedForearms = isCrossed
        if (isCrossed) {
          console.log('🔥 CROSSED FOREARMS DETECTED!')
        }
      }

      results.multiHandLandmarks.forEach((landmarks, index) => {
        const handedness = results.multiHandedness[index].label
        const gesture = determineGesture(landmarks)
        
        // Get wrist position (landmark 0) and convert to screen coordinates
        const wrist = landmarks[0]
        const newPosition = [
          (wrist.x - 0.5) * 10,
          -(wrist.y - 0.5) * 10,
          0
        ]

        // Get confidence score
        const confidence = results.multiHandedness[index].score || 0.9

        // ULTRA-smooth movement with aggressive smoothing
        const smoothingFactor = 0.03  // Very low for maximum smoothing
        const handKey = handedness === 'Left' ? 'leftHand' : 'rightHand'
        const prevPos = previousHandData.current[handKey].position
        
        // Calculate distance moved
        const distance = Math.sqrt(
          Math.pow(newPosition[0] - prevPos[0], 2) +
          Math.pow(newPosition[1] - prevPos[1], 2) +
          Math.pow(newPosition[2] - prevPos[2], 2)
        )
        
        // Only update position if movement is significant enough to avoid jitter
        let smoothedPosition = prevPos
        if (distance > 0.02) {  // Increased threshold to ignore micro-movements
          smoothedPosition = [
            prevPos[0] + (newPosition[0] - prevPos[0]) * smoothingFactor,
            prevPos[1] + (newPosition[1] - prevPos[1]) * smoothingFactor,
            prevPos[2] + (newPosition[2] - prevPos[2]) * smoothingFactor
          ]
        }

        if (handedness === 'Left') {
          handData.leftHand = {
            visible: true,
            gesture,
            position: smoothedPosition,
            confidence
          }
        } else {
          handData.rightHand = {
            visible: true,
            gesture,
            position: smoothedPosition,
            confidence
          }
        }
      })
    }

    // Update previous hand data for next frame
    previousHandData.current = handData

    onHandData(handData)
  }

  return null // This component doesn't render anything visible
}

export default HandDetection
