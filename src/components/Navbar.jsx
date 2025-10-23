import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = ({ cartCount }) => {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => navigate('/')}>
          🌿 GreenLeaf Nursery
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate('/home')}>
            Home
          </button>
          <button className="cart-icon-btn" onClick={() => navigate('/cart')}>
            🛒 Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

