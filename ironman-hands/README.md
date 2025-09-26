# Iron Man Hands - Hand Gesture AR Experience

A React application that uses your webcam and hand detection to display Iron Man hands with repulsor blasts based on your gestures!

## Features

- **Real-time Hand Detection**: Uses MediaPipe to detect hand gestures
- **Iron Man Hands**: 3D rendered Iron Man hands appear when you make fists
- **Repulsor Blasts**: Blue energy blasts fire when you open your hands
- **Webcam Integration**: Real-time video overlay with 3D graphics
- **Responsive Design**: Works on different screen sizes

## How to Use

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Development Server**:
   ```bash
   npm run dev
   ```

3. **Allow Camera Access**: When prompted, allow the browser to access your webcam

4. **Gesture Controls**:
   - **Make Fists** 👊: Iron Man hands will appear on screen
   - **Open Hands** 🖐️: Fire blue repulsor blasts!
   - **Move Your Hands**: The Iron Man hands will follow your hand positions

## Technical Stack

- **React 19** - UI framework
- **Three.js** - 3D graphics rendering
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers and abstractions
- **MediaPipe Hands** - Hand detection and tracking
- **Vite** - Fast build tool and dev server

## Project Structure

```
src/
├── App.jsx                 # Main application component
├── App.css                 # Global styles
├── components/
│   ├── HandDetection.jsx   # MediaPipe hand detection logic
│   ├── IronManHands.jsx    # 3D Iron Man hand models
│   └── BlasterEffect.jsx   # Particle effects for repulsors
```

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari (with some limitations)
- Edge

**Note**: Requires HTTPS for camera access in production environments.

## Troubleshooting

1. **Camera not working**: Make sure you've allowed camera permissions
2. **Hands not detected**: Ensure good lighting and keep hands visible to camera
3. **Performance issues**: Try closing other browser tabs or applications

## Future Enhancements

- [ ] Sound effects for repulsor blasts
- [ ] More detailed Iron Man hand models
- [ ] Multiple gesture recognition
- [ ] Recording functionality
- [ ] Mobile device support

Enjoy your Iron Man experience! 🦾✨