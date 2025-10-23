import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Navbar from './Navbar'
import ProductCard from './ProductCard'

const products = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 29.99,
    image: '🌿',
    description: 'Beautiful tropical plant with split leaves'
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 19.99,
    image: '🌱',
    description: 'Low-maintenance air-purifying plant'
  },
  {
    id: 3,
    name: 'Pothos Golden',
    price: 16.99,
    image: '🪴',
    description: 'Easy-growing trailing vine plant'
  },
  {
    id: 4,
    name: 'Fiddle Leaf Fig',
    price: 39.99,
    image: '🌳',
    description: 'Statement plant with large green leaves'
  },
  {
    id: 5,
    name: 'Peace Lily',
    price: 24.99,
    image: '🌸',
    description: 'Elegant flowering houseplant'
  },
  {
    id: 6,
    name: 'Rubber Plant',
    price: 27.99,
    image: '🌲',
    description: 'Glossy leaves, easy to care for'
  },
  {
    id: 7,
    name: 'Aloe Vera',
    price: 12.99,
    image: '🌵',
    description: 'Medicinal succulent plant'
  },
  {
    id: 8,
    name: 'ZZ Plant',
    price: 22.99,
    image: '🌿',
    description: 'Nearly indestructible houseplant'
  }
]

const HomePage = () => {
  const { getCartCount } = useCart()

  return (
    <div className="home-page">
      <Navbar cartCount={getCartCount()} />
      <div className="home-content">
        <h1>Our Plant Collection</h1>
        <p className="subtitle">Choose from our wide selection of beautiful plants</p>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage

