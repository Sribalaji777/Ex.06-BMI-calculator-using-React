# Ex06 BMI Calculator
## Date: 08-12-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

home.jsx

```
import React from 'react'
import { Link } from 'react-router-dom'
import './bmi.css'

function Home() {
  return (
    <div className="home-container">
      <nav className="navbar">
        <h2>Health<span>Track</span></h2>
        <p>YOUR PERSONAL HEALTH COMPANION</p>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">HEALTH & WELLNESS</span>

          <h1>
            Understand Your Body.
            <span> Track Your Health.</span>
          </h1>

          <p>
            Discover your Body Mass Index with our simple
            and reliable BMI calculator. Get instant results
            and understand your health category.
          </p>

          <Link to="/bmi" className="start-btn">
            Calculate Your BMI →
          </Link>

          <div className="features">
            <div>
              <h3>01</h3>
              <p>Easy Input</p>
            </div>
            <div>
              <h3>02</h3>
              <p>Instant Results</p>
            </div>
            <div>
              <h3>03</h3>
              <p>Health Insights</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="bmi-card">
            <div className="card-icon">♥</div>
            <p className="card-label">BODY MASS INDEX</p>
            <h2>22.5</h2>
            <span className="normal-status">Normal Range</span>

            <div className="bmi-scale">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p className="scale-text">UNDERWEIGHT · NORMAL · OVERWEIGHT · OBESE</p>
          </div>
          <div className="circle circle-one"></div>
          <div className="circle circle-two"></div>
        </div>
      </section>

      <footer>
        © 2026 HealthTrack | Your Health, Your Priority
      </footer>
    </div>
  )
}

export default Home
```
bmi.jsx
```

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
```
result.jsx
```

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
```
bmi.css

```

* {
  box-sizing: border-box;
}

.home-container {
  min-height: 100vh;
  background: #0b1220;
  color: white;
  font-family: Arial, sans-serif;
  padding: 0 8%;
  overflow: hidden;
}

.navbar {
  height: 90px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #263247;
}

.navbar h2 {
  font-size: 27px;
  letter-spacing: 1px;
}

.navbar h2 span {
  color: #38bdf8;
}

.navbar p {
  font-size: 11px;
  letter-spacing: 2px;
  color: #94a3b8;
}

.hero {
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
}

.hero-content {
  max-width: 570px;
}

.tag {
  color: #38bdf8;
  letter-spacing: 3px;
  font-size: 12px;
  font-weight: bold;
}

.hero-content h1 {
  font-size: clamp(38px, 5vw, 60px);
  line-height: 1.15;
  margin: 25px 0;
}

.hero-content h1 span {
  display: block;
  color: #38bdf8;
}

.hero-content > p {
  color: #a6b3c5;
  font-size: 16px;
  line-height: 1.9;
  max-width: 490px;
  margin-bottom: 35px;
}

.start-btn {
  display: inline-block;
  background: #0284c7;
  color: white;
  text-decoration: none;
  padding: 16px 28px;
  border-radius: 8px;
  font-weight: bold;
  transition: 0.3s;
}

.start-btn:hover {
  background: #0ea5e9;
  transform: translateY(-3px);
}

.features {
  display: flex;
  gap: 55px;
  margin-top: 55px;
}

.features h3 {
  color: #38bdf8;
  font-size: 23px;
}

.features p {
  color: #94a3b8;
  font-size: 13px;
}

.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 420px;
  min-height: 350px;
  flex-shrink: 0;
}

.bmi-card {
  position: relative;
  z-index: 2;
  width: 320px;
  padding: 35px;
  background: #172338;
  border: 1px solid #33445d;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

.card-icon {
  width: 48px;
  height: 48px;
  margin: auto;
  border-radius: 14px;
  background: #164e63;
  color: #38bdf8;
  display: grid;
  place-items: center;
  font-size: 25px;
}

.card-label {
  color: #94a3b8;
  font-size: 11px;
  letter-spacing: 2px;
  margin-top: 25px;
}

.bmi-card h2 {
  font-size: 65px;
  margin: 15px 0;
}

.normal-status {
  color: #4ade80;
  background: #14532d;
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 13px;
}

.bmi-scale {
  display: flex;
  gap: 5px;
  margin-top: 35px;
}

.bmi-scale span {
  height: 7px;
  flex: 1;
  border-radius: 10px;
}

.bmi-scale span:nth-child(1) {
  background: #38bdf8;
}

.bmi-scale span:nth-child(2) {
  background: #4ade80;
}

.bmi-scale span:nth-child(3) {
  background: #facc15;
}

.bmi-scale span:nth-child(4) {
  background: #f87171;
}

.scale-text {
  color: #94a3b8;
  font-size: 8px;
  margin-top: 12px;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: #0284c7;
  filter: blur(90px);
  opacity: 0.25;
}

.circle-one {
  width: 250px;
  height: 250px;
  top: 0;
  right: 0;
}

.circle-two {
  width: 180px;
  height: 180px;
  bottom: 0;
  left: 0;
  background: #4ade80;
}

footer {
  text-align: center;
  padding: 25px 0;
  border-top: 1px solid #263247;
  color: #64748b;
  font-size: 12px;
}

@media (max-width: 850px) {
  .hero {
    flex-direction: column;
    padding: 60px 0;
  }

  .hero-visual {
    width: 100%;
  }

  .hero-content h1 {
    font-size: 42px;
  }

  .features {
    gap: 25px;
  }

  .navbar p {
    display: none;
  }
}

@media (max-width: 450px) {
  .home-container {
    padding: 0 5%;
  }

  .bmi-card {
    width: 100%;
  }

  .features {
    gap: 15px;
  }
}

.result-page {
  min-height: 100vh;
  background: #0b1220;
  color: white;
  font-family: Arial, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.result-card {
  width: 100%;
  max-width: 480px;
  background: #172338;
  border: 1px solid #33445d;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
}

.result-card h1 {
  font-size: 32px;
  margin: 20px 0 10px;
}

.result-description {
  color: #94a3b8;
  line-height: 1.6;
}

.bmi-value {
  margin: 30px 0 20px;
}

.bmi-value h2 {
  font-size: 75px;
  margin: 0;
  color: #38bdf8;
}

.bmi-value p {
  color: #94a3b8;
  margin-top: 5px;
}

.status {
  display: inline-block;
  padding: 10px 25px;
  border-radius: 25px;
  font-weight: bold;
  margin-bottom: 25px;
}

.underweight {
  background: #164e63;
  color: #38bdf8;
}

.normal {
  background: #14532d;
  color: #4ade80;
}

.overweight {
  background: #713f12;
  color: #facc15;
}

.obese {
  background: #7f1d1d;
  color: #f87171;
}

.result-details {
  display: flex;
  justify-content: space-around;
  background: #0f172a;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 25px;
}

.result-details div {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.result-details span {
  color: #94a3b8;
  font-size: 13px;
}

.result-details strong {
  font-size: 18px;
}

.home-btn {
  width: 100%;
  padding: 14px;
  margin-top: 12px;
  background: transparent;
  color: #38bdf8;
  border: 1px solid #38bdf8;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
}

.home-btn:hover {
  background: #164e63;
}

.result-note {
  color: #64748b;
  font-size: 11px;
  line-height: 1.6;
  margin-top: 25px;
}
```




## OUTPUT

![alt text](image.png)

![alt text](image-1.png)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
