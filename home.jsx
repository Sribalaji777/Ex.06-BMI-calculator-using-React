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