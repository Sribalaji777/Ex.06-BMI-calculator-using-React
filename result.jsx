
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './bmi.css'

function Result() {
  const location = useLocation()
  const navigate = useNavigate()

  const data = location.state

  if (!data) {
    return (
      <div className="result-page">
        <div className="result-card">
          <h1>No BMI Data Found</h1>
          <p>Please enter your height and weight first.</p>
          <button onClick={() => navigate('/bmi')}>
            Go to Calculator
          </button>
        </div>
      </div>
    )
  }

  const bmi = data.weight / (data.height * data.height)

  let category = ''
  let statusClass = ''

  if (bmi < 18.5) {
    category = 'Underweight'
    statusClass = 'underweight'
  } else if (bmi < 25) {
    category = 'Normal Weight'
    statusClass = 'normal'
  } else if (bmi < 30) {
    category = 'Overweight'
    statusClass = 'overweight'
  } else {
    category = 'Obese'
    statusClass = 'obese'
  }

  return (
    <div className="result-page">
      <div className="result-card">
        <span className="tag">YOUR BMI REPORT</span>

        <h1>Your BMI Result</h1>

        <p className="result-description">
          Here is your Body Mass Index based on your measurements.
        </p>

        <div className="bmi-value">
          <h2>{bmi.toFixed(2)}</h2>
          <p>Body Mass Index</p>
        </div>

        <div className={`status ${statusClass}`}>
          {category}
        </div>

        <div className="result-details">
          <div>
            <span>Height</span>
            <strong>{(data.height * 100).toFixed(1)} cm</strong>
          </div>

          <div>
            <span>Weight</span>
            <strong>{data.weight} kg</strong>
          </div>
        </div>

        <button
          className="calculate-btn"
          onClick={() => navigate('/bmi')}
        >
          Calculate Again →
        </button>

        <button
          className="home-btn"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>

        <p className="result-note">
          BMI is a screening measure and not a complete diagnosis of health.
        </p>
      </div>
    </div>
  )
}

export default Result