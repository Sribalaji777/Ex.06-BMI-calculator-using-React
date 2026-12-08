
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './bmi.css'

function BMI() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const calculateBMI = (e) => {
    e.preventDefault()

    if (height <= 0 || weight <= 0 || height === '' || weight === '') {
      setError('Please enter valid height and weight.')
      return
    }

    const heightInMeter = Number(height) / 100

    navigate('/result', {
      state: {
        height: heightInMeter,
        weight: Number(weight)
      }
    })
  }

  return (
    <div className="bmi-page">
      <nav className="navbar">
        <h2>Health<span>Track</span></h2>
        <Link to="/" className="back-home">Home</Link>
      </nav>

      <div className="form-wrapper">
        <div className="form-card">
          <span className="tag">HEALTH ASSESSMENT</span>

          <h1>Calculate Your BMI</h1>

          <p className="form-description">
            Enter your body measurements to discover
            your Body Mass Index.
          </p>

          <form onSubmit={calculateBMI}>
            <label>Height (cm)</label>

            <input
              type="number"
              placeholder="Enter your height in cm"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="1"
              step="any"
              required
            />

            <label>Weight (kg)</label>

            <input
              type="number"
              placeholder="Enter your weight in kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="1"
              step="any"
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit" className="calculate-btn">
              Calculate BMI →
            </button>
          </form>

          <p className="form-note">
            Your measurements are used only for this calculation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default BMI