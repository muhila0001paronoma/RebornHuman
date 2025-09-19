import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faYoutube, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="bg-black text-white border-t-2 border-b-2 border-blue-500">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left - Brand and Mission */}
          <div className="flex flex-col md:flex-row items-start gap-6">
            {/* Barber Logo */}
            <div className="flex-shrink-0">
              <div className="relative w-20 h-20">
                {/* Barber Head */}
                <div className="absolute top-2 left-2 w-16 h-16 border-2 border-white rounded-full">
                  {/* Mustache */}
                  <div className="absolute top-4 left-4 w-5 h-2 border-2 border-white rounded-full"></div>
                  {/* Beard */}
                  <div className="absolute bottom-2 left-4 w-4 h-4 border-2 border-white rounded-full"></div>
                </div>
                {/* Scissors */}
                <div className="absolute top-6 left-0 w-8 h-0.5 bg-white transform -rotate-45"></div>
                <div className="absolute top-6 right-0 w-8 h-0.5 bg-white transform rotate-45"></div>
                {/* Scissor handles */}
                <div className="absolute top-5 left-0 w-2 h-0.5 bg-white transform -rotate-45"></div>
                <div className="absolute top-5 right-0 w-2 h-0.5 bg-white transform rotate-45"></div>
              </div>
            </div>
            
            {/* Text Content */}
            <div className="flex-1">
              <p className="text-sm leading-relaxed mb-6">
                "Reborn 2 Human is more than a barber shop - it's an experience.
                Our mission is to redefine grooming with premium services, expert
                care, and a touch of luxury."
              </p>
              <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Book Appointment
              </button>
            </div>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#" className="text-white hover:text-blue-400 transition-colors">Service</a></li>
              <li><a href="#" className="text-white hover:text-blue-400 transition-colors">Products</a></li>
              <li><a href="#" className="text-white hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-white hover:text-blue-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Right - Contact Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="text-sm leading-relaxed">
              <p>Address: No.123 Main Street,</p>
              <p>Jaffna, Sri Lanka</p>
              <p className="mt-2">Phone: +94 77 123 4567</p>
              <p>Email: info@reborn2human.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Legal Links */}
            <div className="flex items-center gap-4 text-sm">
              <span>Privacy Policy</span>
              <span className="text-white">|</span>
              <span>Terms & Conditions</span>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="text-xl" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="text-xl" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                <FontAwesomeIcon icon={faYoutube} className="text-xl" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                <FontAwesomeIcon icon={faTwitter} className="text-xl" />
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center mt-4 text-sm text-gray-400">
            © 2025 Reborn 2 Human. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
