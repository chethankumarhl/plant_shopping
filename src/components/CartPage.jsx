import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    alert('Thank you for your purchase! Your order has been placed.')
    clearCart()
    navigate('/home')
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <nav className="navbar">
          <div className="nav-container">
            <div className="logo" onClick={() => navigate('/')}>
              🌿 GreenLeaf Nursery
            </div>
            <div className="nav-links">
              <button className="nav-link" onClick={() => navigate('/home')}>
                Home
              </button>
            </div>
          </div>
        </nav>
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some plants to get started!</p>
          <button className="cta-button" onClick={() => navigate('/home')}>
            Browse Plants
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigate('/')}>
            🌿 GreenLeaf Nursery
          </div>
          <div className="nav-links">
            <button className="nav-link" onClick={() => navigate('/home')}>
              Home
            </button>
          </div>
        </div>
      </nav>
      
      <div className="cart-content">
        <h1>Shopping Cart</h1>
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">{item.image}</div>
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p className="cart-item-description">{item.description}</p>
              </div>
              <div className="cart-item-price">${item.price}</div>
              <div className="cart-item-quantity">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>$5.99</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${(getCartTotal() + 5.99).toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartPage

