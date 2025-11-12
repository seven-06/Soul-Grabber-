import React, { useState } from 'react'

export default function RecommendationForm({ onRecommend }) {
  const [budget, setBudget] = useState('')
  const [useCase, setUseCase] = useState('casual')
  const [deviceType, setDeviceType] = useState('any')

  const handleSubmit = (e) => {
    e.preventDefault()
    onRecommend({ budget, useCase, deviceType })
  }

  return (
    <form className="recommendation-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>What are you looking for?</label>
        <select 
          className="select-input"
          value={deviceType} 
          onChange={(e) => setDeviceType(e.target.value)}
        >
          <option value="">Select device category</option>
          <option value="any">Any Device</option>
          <option value="mobile">Smartphone</option>
          <option value="laptop">Laptop</option>
          <option value="desktop">Desktop</option>
          <option value="gaming">Gaming Setup</option>
        </select>
      </div>

      <div className="form-group">
        <label>Budget: ₹{(Number(budget) * 83).toLocaleString()}</label>
        <input
          type="range"
          min="10000"
          max="500000"
          step="1000"
          value={budget * 83}
          onChange={(e) => setBudget(Math.round(e.target.value / 83))}
          className="budget-slider"
        />
        <div className="budget-range">
          <span>₹10,000</span>
          <span>₹5,00,000</span>
        </div>
      </div>

      <div className="form-group">
        <label>What matters most?</label>
        <select 
          className="select-input"
          value={useCase} 
          onChange={(e) => setUseCase(e.target.value)}
        >
          <option value="">Select your priority</option>
          <option value="casual">Everyday Use</option>
          <option value="gaming">Gaming Performance</option>
          <option value="productivity">Work & Productivity</option>
          <option value="photo">Photography & Editing</option>
          <option value="video">Video & Content Creation</option>
          <option value="coding">Programming & Development</option>
        </select>
      </div>

      <button type="submit" className="submit-button">
        Find My Perfect Device
      </button>
    </form>
  )
}