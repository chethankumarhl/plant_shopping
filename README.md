# GreenLeaf Nursery - Plant E-commerce Application

A beautiful React-based e-commerce application for a plant nursery with full shopping cart functionality.

## Features

- **Landing Page**: Welcome page with company information and call-to-action
- **Home Page**: Product catalog with add-to-cart functionality
- **Shopping Cart**: Full cart management with quantity controls
- **Checkout**: Complete checkout process
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── LandingPage.jsx    # Landing page with company info
│   ├── HomePage.jsx       # Product listing page
│   ├── CartPage.jsx       # Shopping cart page
│   ├── Navbar.jsx         # Navigation bar
│   └── ProductCard.jsx    # Product card component
├── context/
│   └── CartContext.jsx    # Cart state management
├── App.jsx                # Main app component with routing
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## Technologies Used

- React 18
- React Router DOM
- Vite
- Context API for state management

## Features Breakdown

### Cart Management
- Add items to cart
- Remove items from cart
- Update item quantities
- Real-time cart total calculation
- Cart badge showing item count

### Product Features
- 8 different plant products
- Product descriptions
- Price display
- Visual feedback when items are added

### Navigation
- Smooth routing between pages
- Company logo links back to landing page
- Cart icon with item count badge

## Customization

You can easily customize the products by editing the `products` array in `src/components/HomePage.jsx`. Each product should have:
- `id`: Unique identifier
- `name`: Product name
- `price`: Product price
- `image`: Emoji or image icon
- `description`: Product description

