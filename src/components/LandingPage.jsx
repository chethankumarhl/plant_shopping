import React from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="logo">🌿 GreenLeaf Nursery</div>
        <h1>Welcome to GreenLeaf Nursery</h1>
        <p className="tagline">Your One-Stop Shop for Beautiful Plants</p>
        
        <div className="about-section">
          <h2>About Us</h2>
          <p>
            GreenLeaf Nursery has been serving plant enthusiasts for over 20 years. 
            We specialize in providing high-quality indoor and outdoor plants, from 
            succulents to flowering beauties. Our expert team is dedicated to helping 
            you find the perfect plants to transform your space into a green paradise.
          </p>
          <p>
            Whether you're a seasoned gardener or just starting your plant journey, 
            we have something for everyone. Visit our shop to browse our extensive 
            collection of carefully curated plants.
          </p>
        </div>

        <div className="features">
          <div className="feature">
            <div className="feature-icon">🌱</div>
            <h3>Fresh Plants</h3>
            <p>Hand-picked, healthy plants delivered with care</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🏆</div>
            <h3>Quality Guaranteed</h3>
            <p>100% satisfaction or your money back</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick shipping to your doorstep</p>
          </div>
        </div>

        <button className="cta-button" onClick={() => navigate('/home')}>
          Shop Now
        </button>
      </div>
    </div>
  )
}

export default LandingPage

