import React from 'react'

export default function RecommendationResult({ result }) {
  if (!result) return <div className="result">No recommendation yet — enter your details and click Recommend.</div>
  if (result.message) return <div className="result error">{result.message}</div>

  return (
    <div className="result">
      <h2>Recommended Device</h2>
      <div className="card">
        <h3>{result.name}</h3>
        <div className="specs">
          {Object.entries(result.specs).map(([key, value]) => (
            <p key={key}><strong>{key}:</strong> {value}</p>
          ))}
        </div>
        <p className="price">
          <em>Price:</em> ₹{result.price.inr.toLocaleString()} (${result.price.usd.toLocaleString()})
        </p>
      </div>
      {result.tips && result.tips.length > 0 && (
        <div className="tips">
          <h4>Highlights</h4>
          <ul>
            {result.tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}