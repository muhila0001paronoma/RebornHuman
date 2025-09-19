import React from 'react'
import Navbar from '../components/Navbar'
import EmailIcon from '../assets/email.png'
import PhoneIcon from '../assets/phone.png'
import LocationIcon from '../assets/location.png'

const ContactPage = ({ onHome, onSignIn }) => {
  return (
    <div className="min-h-screen text-white" style={{backgroundColor: '#222222'}}>
      {/* Header */}
      <Navbar onSignIn={onSignIn} onProducts={onHome} onAbout={onHome} onHome={onHome} />

      {/* Contact Section */}
      <section className="py-16" style={{ backgroundColor: '#222222' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-white rounded-lg p-8" style={{ backgroundColor: '#00000099' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column - Contact Information */}
              <div>
                <h1 
                  className="text-5xl font-bold text-white mb-6"
                  style={{
                    fontFamily: 'Poetsen One',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '60px',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}
                >
                  Get In Touch
                </h1>
                <p 
                  className="text-white text-lg leading-relaxed mb-8"
                  style={{ fontFamily: 'Poppins' }}
                >
                  Whether you're booking your next appointment, asking about our services, or just saying hello - we'd love to hear from you. Our team at Reborn 2 Human is always ready to assist.
                </p>

                {/* Contact Details */}
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center">
                      <img src={EmailIcon} alt="Email" className="w-12 h-12" />
                    </div>
                    <span className="text-white text-lg" style={{ fontFamily: 'Poppins' }}>
                      info@reborn2human.com
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center">
                      <img src={PhoneIcon} alt="Phone" className="w-12 h-12" />
                    </div>
                    <span className="text-white text-lg" style={{ fontFamily: 'Poppins' }}>
                      +94 77 123 4567
                    </span>
                  </div>

                  {/* Address */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center">
                      <img src={LocationIcon} alt="Location" className="w-12 h-12" />
                    </div>
                    <span className="text-white text-lg" style={{ fontFamily: 'Poppins' }}>
                      No.123 Main Street, Jaffna, Srilanka
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column - Contact Form */}
              <div>
                <form className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full px-4 py-3 bg-white text-black rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  {/* Email/Phone Field */}
                  <div>
                    <input
                      type="text"
                      placeholder="Email Address / Phone Number"
                      className="w-full px-4 py-3 bg-white text-black rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-red-500"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <textarea
                      placeholder="Message"
                      rows={6}
                      className="w-full px-4 py-3 bg-white text-black rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                      style={{ fontFamily: 'Poppins' }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="text-white font-medium transition-colors"
                      style={{ 
                        fontFamily: 'Poppins',
                        backgroundColor: '#00000099',
                        border: '2px solid #FFFFFF',
                        width: '242px',
                        height: '58px',
                        borderRadius: '15px',
                        borderWidth: '2px'
                      }}
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d80.0077!3d9.6615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe5366b0775e89%3A0x2b0a2f5d8ed0f91b!2sJaffna%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Reborn 2 Human Location"
            />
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

export default ContactPage
