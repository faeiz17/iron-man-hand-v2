import React from 'react'
import '../styles/UIPanel.css'

const UIPanel = ({ handData, suitColor, onSuitColorChange, isPowered }) => {
  const suits = [
    { id: 'mark50', name: 'Mark 50', color: '#DC143C' },
    { id: 'mark42', name: 'Mark 42', color: '#AA0000' },
    { id: 'mark46', name: 'Mark 46', color: '#990000' },
    { id: 'mark85', name: 'Mark 85', color: '#FF4500' },
    { id: 'bleeding', name: 'Bleeding Edge', color: '#8B0000' }
  ]

  const gestureNames = {
    fist: '👊 Fist',
    open: '✋ Open Hand',
    peace: '✌️🕷️ Peace / Web Shooter',
    thumbsup: '👍 Thumbs Up',
    point: '☝️ Pointing'
  }

  const getGestureDescription = (gesture) => {
    const descriptions = {
      fist: 'Ready to fight',
      open: 'Charging repulsor',
      peace: 'Web shooter ready - push forward!',
      thumbsup: 'Approval mode',
      point: 'Targeting'
    }
    return descriptions[gesture] || 'Unknown'
  }

  return (
    <div className="ui-panel">
      {/* Header */}
      <div className="panel-header">
        <h2>IRON MAN LAB</h2>
        <div className={`power-indicator ${isPowered ? 'active' : ''}`}>
          <div className="power-dot"></div>
          {isPowered ? 'POWERED' : 'STANDBY'}
        </div>
      </div>

      {/* Suit Selection */}
      <div className="suit-selector">
        <h3>SUIT SELECTION</h3>
        <div className="suit-grid">
          {suits.map(suit => (
            <button
              key={suit.id}
              className={`suit-btn ${suitColor === suit.id ? 'active' : ''}`}
              onClick={() => onSuitColorChange(suit.id)}
              title={suit.name}
              style={{
                backgroundColor: suit.color,
                opacity: suitColor === suit.id ? 1 : 0.6
              }}
            >
              <span className="suit-label">{suit.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UIPanel
