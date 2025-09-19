import React, { useState } from 'react'

import Navbar from '../components/Navbar'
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

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Information */}
            <div>
              <div className="flex items-center mb-6">
                {/* Beard and Mustache Logo */}
                <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                {/* Crossed Scissors */}
                <div className="w-12 h-12 border-2 border-yellow-400 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l2.36 2.36c-.5.23-1.05.36-1.64.36-2.21 0-4-1.79-4-4s1.79-4 4-4c.59 0 1.14.13 1.64.36L14 10l-2.36-2.36z"/>
                  </svg>
                </div>
              </div>
              <p 
                className="text-white mb-6 leading-relaxed"
                style={{ fontFamily: 'Poppins' }}
              >
                "Reborn 2 Human is more than a barber shop - it's an experience. Our mission is to redefine grooming with premium services, expert care, and a touch of luxury."
              </p>
              <button 
                className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                style={{ fontFamily: 'Poppins' }}
              >
                Book Appointment
              </button>
            </div>

            {/* Quick Links */}
            <div>
              <h3 
                className="text-white font-bold text-lg mb-6"
                style={{ fontFamily: 'Poppins' }}
              >
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li><a href="#home" className="text-white hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Home</a></li>
                <li><a href="#services" className="text-white hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Service</a></li>
                <li><a href="#products" className="text-white hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Products</a></li>
                <li><a href="#about" className="text-white hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>About Us</a></li>
                <li><a href="#contact" className="text-white hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Contact Us</a></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 
                className="text-white font-bold text-lg mb-6"
                style={{ fontFamily: 'Poppins' }}
              >
                Contact Us
              </h3>
              <div className="space-y-3 text-white">
                <p style={{ fontFamily: 'Poppins' }}>Address: No.123 Main Street, Jaffna, Srilanka</p>
                <p style={{ fontFamily: 'Poppins' }}>Phone: +94 77 123 4567</p>
                <p style={{ fontFamily: 'Poppins' }}>Email: info@reborn2human.com</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="flex space-x-4 text-white text-sm mb-4 sm:mb-0">
              <a href="#privacy" className="hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Privacy Policy</a>
              <span>|</span>
              <a href="#terms" className="hover:text-gray-300 transition-colors" style={{ fontFamily: 'Poppins' }}>Terms & Conditions</a>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ProductsPage
