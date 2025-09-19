import React, { useRef } from 'react'
import Navbar from '../components/Navbar'
import OurstoryImage from '../assets/Ourstory.jpg'

const AboutUsPage = ({ onHome, onSignIn, onContact }) => {
  const scrollContainerRef = useRef(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -420, // Width of one card + gap
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 420, // Width of one card + gap
        behavior: 'smooth'
      })
    }
  }

  const teamMembers = [
    {
      id: 1,
      name: 'Rajees Kumar',
      title: 'Senior Barber',
      experience: '5 Years Experience',
      quote: '"Every Haircut is a chance to redefine style"',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'John Miller',
      title: 'Shaving Expert',
      experience: '3 Years Experience',
      quote: '"A great beard starts here"',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Luke Davis',
      title: 'Junior Barber',
      experience: '1 1/2 Years Experience',
      quote: '"Precision and style in every cut"',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
    }
  ]

  return (
    <div className="min-h-screen text-white" style={{backgroundColor: '#222222'}}>
      {/* Header */}
      <Navbar onSignIn={onSignIn} onProducts={onHome} onAbout={onHome} onHome={onHome} onContact={onContact} />

      {/* Our Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <div className="order-2 lg:order-1">
              <div className="bg-white h-96 rounded-lg overflow-hidden">
                <img 
                  src={OurstoryImage} 
                  alt="Reborn 2 Human Barbershop Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column - Text */}
            <div className="order-1 lg:order-2">
              <h1 
                className="text-5xl font-bold text-white mb-8"
                style={{
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: '60px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                Our Story
              </h1>
              <p 
                className="text-white"
                  style={{ 
                    fontFamily: 'Poppins',
                    fontWeight: 200,
                    fontStyle: 'normal',
                    fontSize: '20px',
                    lineHeight: '150%',
                    letterSpacing: '20%',
                    textAlign: 'justify'
                  }}
              >
                Reborn 2 Human was founded to redefine men's grooming. Our mission is to empower confidence and style through expert haircuts, beard care, and premium grooming services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="bg-gray-800 border border-white rounded-lg p-8" style={{ backgroundColor: '#00000099' }}>
              <h2 
                className="text-3xl font-bold text-white mb-6"
                style={{ 
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: '50px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                Mission
              </h2>
              <p 
                className="text-white text-lg leading-relaxed"
                style={{ fontFamily: 'Poppins' }}
              >
                Deliver exceptional grooming experiences that leave every client looking and feeling their best
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-gray-800 border border-white rounded-lg p-8" style={{ backgroundColor: '#00000099' }}>
              <h2 
                className="text-3xl font-bold text-white mb-6"
                style={{ 
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: '50px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                Vision
              </h2>
              <p 
                className="text-white text-lg leading-relaxed"
                style={{ fontFamily: 'Poppins' }}
              >
                Become the go-to destination for men's style and confidence in jaffna
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-16 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-5xl font-bold text-white text-center mb-12"
            style={{
              fontFamily: 'Poetsen One',
              fontWeight: 400,
              fontStyle: 'normal',
              fontSize: '60px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          >
            Meet Our Team
          </h2>

          {/* Team Members Carousel */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button 
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-all"
            >
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={scrollRight}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-all"
            >
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Horizontal Scrolling Cards */}
            <div 
              ref={scrollContainerRef} 
              className="flex gap-6 overflow-x-auto px-12 py-4 hide-scrollbar"
            >
              {teamMembers.map((member, index) => (
                <div 
                  key={member.id} 
                  className={`border rounded-lg p-6 flex items-center gap-6 min-w-[400px] flex-shrink-0 ${
                    index === 1 ? 'border-blue-500' : 'border-white'
                  }`}
                  style={{ backgroundColor: '#00000099' }}
                >
                  {/* Profile Picture */}
                  <div className="w-24 h-24 flex-shrink-0">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover border-2 border-white"
                    />
                  </div>

                  {/* Member Info */}
                  <div className="flex-1 text-left">
                    <h3 
                      className="text-white font-bold text-xl mb-1"
                      style={{ fontFamily: 'Poppins' }}
                    >
                      {member.name}
                    </h3>
                    <p 
                      className="text-white text-lg mb-1"
                      style={{ fontFamily: 'Poppins' }}
                    >
                      {member.title}
                    </p>
                    <p 
                      className="text-white text-base mb-2"
                      style={{ fontFamily: 'Poppins' }}
                    >
                      {member.experience}
                    </p>
                    <p 
                      className="text-white text-sm italic"
                      style={{ fontFamily: 'Poppins' }}
                    >
                      {member.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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

export default AboutUsPage
