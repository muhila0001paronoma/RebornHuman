import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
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

      <Footer />
    </div>
  )
}

export default ContactPage
