import React, { useState } from "react";
import BookingModal from "./BookingModal";

function Navbar({ onSignIn, onProducts, onAbout, onHome, onContact, onServices }) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="logo" onClick={onHome} style={{ cursor: 'pointer' }}>
        Reborn <span className="logo-2">2</span> Human
      </div>

      {/* Center - Links */}
      <div className="navbar-center hidden md:flex">
        <button onClick={onHome}>Home</button>
        <button onClick={onServices}>Services</button>
        <button onClick={onProducts}>Products</button>
        <button onClick={onAbout}>About Us</button>
        <button onClick={onContact}>Contact Us</button>
      </div>

      {/* Right - Buttons */}
      <div className="navbar-right">
        <button className="btn-white" onClick={openBookingModal}>
          Book Appointment
        </button>
        <div className="profile-pic">
          <img src="src/assets/profile.jpg" alt="Profile" className="profile-image" />
        </div>
      </div>
      
      {/* Booking Modal */}
      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
    </nav>
  );
}

export default Navbar;


