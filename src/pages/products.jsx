import React, { useState } from 'react'

import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import Product1 from '../assets/product1.png'
import Product2 from '../assets/product2.png'
import Product3 from '../assets/product3.png'
import Product4 from '../assets/product4.png'
import Product5 from '../assets/product5.png'
import Product6 from '../assets/product6.png'

const ProductsPage = ({ onHome, onSignIn, onContact }) => {
  const [activeCategory, setActiveCategory] = useState('Hair Care')
  const [searchTerm, setSearchTerm] = useState('')
  const [cartCount, setCartCount] = useState(2)


  const categories = ['Hair Care', 'Beard Care', 'Skin Care', 'Shaving Essentials']

  const products = [
    {
      id: 1,
      name: 'Beard Oil - Classic',
      brand: 'Honest Amish',
      price: '3200.00',
      image: Product1,
      category: 'Beard Care'
    },
    {
      id: 2,
      name: 'Beard Balm',
      brand: 'Beardbrand',
      price: '4200.00',
      image: Product2,
      category: 'Beard Care'
    },
    {
      id: 3,
      name: 'Beard Comb - Wooden',
      brand: 'Kent',
      price: '2000.00',
      image: Product3,
      category: 'Beard Care'
    },
    {
      id: 4,
      name: 'Beard Wash',
      brand: 'Scotch Porter',
      price: '3900.00',
      image: Product4,
      category: 'Beard Care'
    },
    {
      id: 5,
      name: 'Beard Growth Serum',
      brand: 'Premium',
      price: '2750.00',
      image: Product5,
      category: 'Beard Care'
    },
    {
      id: 6,
      name: 'Beard Styling Kit',
      brand: 'Viking Revolution',
      price: '3500.00',
      image: Product6,
      category: 'Beard Care'
    }
  ]

  const handleAddToCart = (productId) => {
    setCartCount(prev => prev + 1)
    console.log('Added to cart:', productId)
  }

  return (
    <div className="min-h-screen text-white" style={{backgroundColor: '#222222'}}>
      {/* Header */}
      <Navbar onSignIn={onSignIn} onProducts={onHome} onAbout={onHome} onHome={onHome} onContact={onContact} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-center flex-1">
            <h1 
              className="text-white mb-2"
              style={{
                fontFamily: 'Poetsen One',
                fontWeight: 400,
                fontStyle: 'normal',
                fontSize: '90px',
                lineHeight: '100%',
                letterSpacing: '0%'
              }}
            >
              Our Products
            </h1>
            <p 
              className="text-gray-300"
              style={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontStyle: 'normal',
                fontSize: '30px',
                lineHeight: '100%',
                letterSpacing: '0%',
                textAlign: 'center'
              }}
            >
              Premium grooming essentials to keep you looking sharp
            </p>
          </div>
          <div 
            className="flex items-center justify-center space-x-2 bg-white border-2 border-black"
            style={{
              width: '120px',
              height: '50px',
              borderRadius: '50px'
            }}
          >
            <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 25 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
            <span className="text-black font-bold">Cart ({cartCount})</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex mb-6">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex-1 py-3 font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-white text-black'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              } ${
                index === 0 ? 'rounded-l-lg' : ''
              } ${
                index === categories.length - 1 ? 'rounded-r-lg' : ''
              }`}
              style={{
                border: '4px solid #FFFFFF',
                borderRight: index < categories.length - 1 ? 'none' : '4px solid #FFFFFF',
                fontFamily: 'Poppins'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 flex justify-center">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white text-black placeholder-gray-500 px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-gray-300"
              style={{
                width: '574px',
                height: '60px',
                borderRadius: '15px',
                fontFamily: 'Poppins'
              }}
            />
            <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="rounded-lg overflow-hidden transition-colors" style={{ backgroundColor: '#00000099' }}>
              {/* Product Image */}
              <div className="bg-white h-64 flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Product Info */}
              <div className="p-6">
                <h3 
                  className="text-white font-bold text-xl mb-2"
                  style={{ fontFamily: 'Poppins' }}
                >
                  {product.name}
                </h3>
                <p 
                  className="text-gray-300 text-base mb-3"
                  style={{ fontFamily: 'Poppins' }}
                >
                  {product.brand}
                </p>
                <p 
                  className="text-white font-semibold text-lg mb-6"
                  style={{ fontFamily: 'Poppins' }}
                >
                  LKR {product.price}
                </p>
                
                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(product.id)}
                  className="w-full bg-white text-black py-3 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  style={{ fontFamily: 'Poppins' }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProductsPage
