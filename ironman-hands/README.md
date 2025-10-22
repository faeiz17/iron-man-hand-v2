# Iron Man Hands v2 🦾 Enhanced Edition

A futuristic web application that transforms your hands into Iron Man's repulsors using real-time hand detection and 3D visualization. Make different gestures to trigger various Iron Man suit effects with realistic physics and immersive visuals.

![Iron Man Hands Demo](https://img.shields.io/badge/Demo-Live-brightgreen) ![React](https://img.shields.io/badge/React-19.1.1-blue) ![Three.js](https://img.shields.io/badge/Three.js-0.180.0-orange) ![MediaPipe](https://img.shields.io/badge/MediaPipe-Hands-red) ![Enhanced](https://img.shields.io/badge/Status-Enhanced-ff69b4)

## ✨ New Features in v2 Enhanced

- **🎭 Advanced Gesture Recognition** - 5 different hand gestures now supported:
  - 👊 **Fist** - Display detailed Iron Man hands
  - ✋ **Open Hand** - Fire powerful repulsors
  - ✌️ **Peace Sign** - Peaceful mode
  - 👍 **Thumbs Up** - Approval gesture
  - ☝️ **Pointing** - Targeting mode

- **🎨 Multiple Suit Skins** - Choose from 5 iconic Iron Man suits:
  - Mark 50 (Standard Blue/Gold)
  - Mark 42 (Orange/Red variant)
  - Mark 46 (Yellow/Gold)
  - Mark 85 (Final Orange)
  - Bleeding Edge (Dark Red)

- **💥 Enhanced Particle Effects** - Realistic energy blast system:
  - Dynamic particle acceleration
  - Multiple energy ring layers
  - Spiral energy bands
  - Pulsing core effect
  - Color-coordinated to suit selection

- **📊 Live Control Panel** - Real-time status monitoring:
  - Suit selector with instant switching
  - Gesture recognition display
  - Confidence level meters
  - Power status indicator
  - Hand detection feedback

- **🎯 Realistic Repulsor Design** - Improved 3D geometry:
  - Layered repulsor chambers
  - Charging effect animations
  - Material-based rendering
  - Dynamic glow intensity

- **📱 Responsive UI** - Mobile-optimized interface:
  - Adaptive layout for different screen sizes
  - Touch-friendly controls
  - Optimized performance

## 🎮 Gesture Guide

| Gesture | Icon | Action | Description |
|---------|------|--------|-------------|
| Fist | 👊 | Show Hands | Display detailed Iron Man hands with arc reactor |
| Open Hand | ✋ | Fire Blasts | Activate repulsor weapons with particles |
| Peace Sign | ✌️ | Peace Mode | Display peace gesture with active glow |
| Thumbs Up | 👍 | Approval | Show thumbs up with energy indicator |
| Point | ☝️ | Target | Extend index finger for targeting |

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Modern web browser with WebRTC support
- Webcam with good lighting

### Installation

   ```bash
# Navigate to project directory
cd ironman-hands

# Install dependencies
   npm install

# Start development server
   npm run dev
   ```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🛠️ Technology Stack

### Core Technologies
- **React 19.1.1** - Modern UI framework with hooks
- **Vite** - Ultra-fast build tool and dev server
- **Three.js 0.180.0** - Powerful 3D graphics engine

### 3D Visualization
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful 3D components and utilities
- **Advanced Materials** - Metallic, emissive, and transparent shaders

### Machine Learning
- **@mediapipe/hands** - Google's advanced hand tracking ML model
- **@mediapipe/camera_utils** - Real-time camera processing
- **@mediapipe/drawing_utils** - Hand landmark visualization utilities

## 📁 Project Structure

```
ironman-hands/
├── src/
│   ├── components/
│   │   ├── HandDetection.jsx      # Advanced gesture detection (5 poses)
│   │   ├── IronManHands.jsx       # 3D hand models (gesture-based rendering)
│   │   ├── BlasterEffect.jsx      # Enhanced particle effects
│   │   ├── IronManLab.jsx         # Immersive background
│   │   └── UIPanel.jsx            # New control panel component
│   ├── styles/
│   │   └── UIPanel.css            # Control panel styling
│   ├── App.jsx                    # Main application logic
│   ├── App.css                    # Enhanced application styles
│   └── main.jsx                   # Entry point
├── public/                        # Static assets
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## 🎯 Key Improvements

### 1. Advanced Hand Detection
- **Multi-gesture Recognition** - Detects fist, open hand, peace, thumbs up, and point
- **Confidence Scoring** - Real-time confidence meters for accuracy feedback
- **Optimized Smoothing** - Smooth motion with minimal jitter
- **21-point Hand Tracking** - Full hand landmark detection via MediaPipe

### 2. Enhanced 3D Models
- **Gesture-Based Rendering** - Different models for each gesture
- **Realistic Materials** - Metallic, emissive, and material properties
- **Dynamic Scaling** - Repulsor charging animations
- **Color Customization** - All suit colors reflect through materials

### 3. Particle System Overhaul
```javascript
// Features:
- 150 particles per blast (up from 100)
- Age-based particle fading
- Gravity-like acceleration effects
- Circular spread pattern
- Additive blending for realistic glow
- Size variation based on particle age
```

### 4. UI Control Panel
- **Suit Selector** - 5x2 grid for easy switching
- **Hand Status Display** - Real-time gesture and confidence
- **Power Indicator** - Shows system status (POWERED/STANDBY)
- **Gesture Reference** - Built-in instructions with emojis
- **Responsive Design** - Adapts to screen size

### 5. Material System
```javascript
// Suit Color Schemes:
const colorSchemes = {
  mark50: { primary: '#DC143C', secondary: '#B22222', accent: '#FFD700', glow: '#00BFFF' },
  mark42: { primary: '#AA0000', secondary: '#660000', accent: '#FF9900', glow: '#FF6600' },
  mark46: { primary: '#990000', secondary: '#660000', accent: '#CCAA00', glow: '#FFAA00' },
  mark85: { primary: '#FF4500', secondary: '#CC2200', accent: '#FFD700', glow: '#FF6600' },
  bleeding: { primary: '#8B0000', secondary: '#330000', accent: '#FFD700', glow: '#FF0000' }
}
```

## ⚙️ Configuration

### Hand Detection Settings
```javascript
// In HandDetection.jsx
hands.setOptions({
  maxNumHands: 2,                    // Detect both hands
  modelComplexity: 1,                // Medium complexity
  minDetectionConfidence: 0.8,       // 80% minimum
  minTrackingConfidence: 0.9         // 90% for tracking
})
```

### Smoothing Parameters
```javascript
const smoothingFactor = 0.08        // Lower = smoother (0.02-0.1)
const minimumMovement = 0.05        // Ignore micro-movements
```

### Particle System
```javascript
const particleCount = 150           // Particles per blast
const particleLifespan = 1.5        // Seconds before fade
const accelerationZ = 0.01          // Gravity-like effect
```

## 🎨 Customization Guide

### Changing Suit Colors
Edit the `colorSchemes` object in `IronManHands.jsx`:
```javascript
yourSuit: { 
  primary: '#YOUR_COLOR',    // Main hand color
  secondary: '#YOUR_COLOR',  // Details/shading
  accent: '#YOUR_COLOR',     // Gold accents
  glow: '#YOUR_COLOR'        // Repulsor glow
}
```

### Adjusting Repulsor Intensity
Modify in `BlasterEffect.jsx`:
```javascript
emissiveIntensity={4}          // Increase for brighter glow
opacity={0.95}                 // Alpha transparency
blending={THREE.AdditiveBlending}  // Glow effect
```

### Fine-tuning Gestures
Adjust detection thresholds in `HandDetection.jsx`:
```javascript
detectFist: closedCount >= 4    // Fingers needed to close
detectThumbsUp: thumbUp && fingersClosed && thumbToTheSide
// Adjust confidence thresholds as needed
```

## 🐛 Troubleshooting

### Camera Issues
- **Not Starting**: Check browser permissions (Settings → Camera)
- **Blank Video**: Ensure camera isn't used by other apps
- **Poor Quality**: Improve lighting or move closer to camera

### Gesture Recognition Problems
- **Fist Not Detected**: Make sure all fingers are closed
- **False Positives**: Increase confidence thresholds
- **Jittery Hands**: Lower smoothing factor (currently 0.08)

### Performance Issues
- **Lag/Stuttering**: 
  - Close unnecessary browser tabs
  - Reduce particle count to 100
  - Lower model complexity to 0
- **High CPU**: Disable other GPU-intensive apps

### 3D Rendering Issues
- **Black Screen**: Ensure hardware acceleration is enabled
- **Flickering**: Check for conflicting CSS or animations
- **Memory Leak**: Reload page if performance degrades over time

## 📈 Performance Metrics

| Metric | Value | Notes |
|--------|-------|-------|
| Hand Detection | ~30fps | Real-time processing |
| Particle Count | 150/hand | Configurable |
| 3D Model Triangles | ~2000 | Optimized geometry |
| Texture Resolution | Canvas-based | Dynamic generation |
| Memory Usage | ~150MB | Average runtime |

## 🔮 Future Enhancements

- [ ] Sound effects system with Web Audio API
- [ ] Two-hand combination gestures
- [ ] Haptic feedback for mobile devices
- [ ] Hand pose recording and playback
- [ ] Multiplayer gesture battles
- [ ] AR mode with device camera
- [ ] Custom gesture creation
- [ ] Performance analytics dashboard
- [ ] Voice commands integration
- [ ] Full-body pose estimation

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google MediaPipe** - Industry-leading ML hand tracking
- **Three.js Community** - Incredible 3D graphics library
- **React Three Fiber** - Making 3D accessible in React
- **Marvel Studios** - Iron Man inspiration and design reference

## 🔗 Resources

- [MediaPipe Hands Documentation](https://developers.google.com/mediapipe/solutions/vision/hand_landmarker)
- [Three.js Documentation](https://threejs.org/docs)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Web RTC Specifications](https://webrtc.org/)

## 📞 Support

For issues, questions, or suggestions:
1. Check the troubleshooting section above
2. Review existing GitHub issues
3. Open a new issue with detailed description

---

**Made with ❤️ and lots of ☕ for the future of Human-Computer Interaction**

*"I am Iron Man."* - Tony Stark

**Version:** 2.0 Enhanced  
**Last Updated:** 2025  
**Status:** Active Development