import React, { useState } from "react";

const servicesData = {
  "Haircuts": [
    { name: "Classic Haircut", description: "Professional Haircut with styling finish", duration: "30 mins", price: "LKR 1500.00", reviews: "★ 4.8 (120 Reviews)", image: "/h1.png" },
    { name: "Taper Fade Haircut", description: "Modern low/high fade for sharp look", duration: "40 mins", price: "LKR 1900.00", reviews: "★ 4.6 (43 Reviews)", image: "/h2.png" },
    { name: "Undercut", description: "Trendy undercut with style finish", duration: "40 mins", price: "LKR 2200.00", reviews: "★ 4.8 (120 Reviews)", image: "/h3.png" },
    { name: "Scissor Cut", description: "Layered scissor cut for natural style", duration: "45 mins", price: "LKR 3000.00", reviews: "★ 4.6 (43 Reviews)", image: "/h4.png" },
  ],
  "Beard Shaving": [
    { name: "Beard Trim", description: "Clean shape & trim", duration: "20 mins", price: "LKR 1000.00", reviews: "★ 4.8 (120 Reviews)", image: "/b1.png" },
    { name: "Beard Styling", description: "Lineup & contour styling", duration: "30 mins", price: "LKR 1500.00", reviews: "★ 4.6 (43 Reviews)", image: "/b2.png" },
  ],
  "Hair Styling & Grooming": [
    { name: "Hair wash & Blow dry", description: "Refresh & style finish", duration: "20 mins", price: "LKR 800.00", reviews: "★ 4.4 (239 Reviews)", image: "/hs1.png" },
    { name: "Hair Styling", description: "Event-ready look", duration: "15 mins", price: "LKR 750.00", reviews: "★ 4.6 (54 Reviews)", image: "/hs2.png" },
  ],
  "Facial & Skin Care": [
    { name: "Express Facial", description: "Quick refresh", duration: "20 mins", price: "LKR 2000.00", reviews: "★ 4.7 (103 Reviews)", image: "/f1.png" },
    { name: "Deep Cleansing Facial", description: "Removes dirt & blackheads", duration: "45 mins", price: "LKR 3000.00", reviews: "★ 4.8 (14 Reviews)", image: "/f2.png" },
  ],
  "Special Grooming": [
    { name: "Wedding Package", description: "Complete grooming for special day", duration: "120 mins", price: "LKR 8000.00", reviews: "★ 4.9 (25 Reviews)", image: "/g1.png" },
    { name: "Executive Package", description: "Premium business look", duration: "90 mins", price: "LKR 6000.00", reviews: "★ 4.7 (45 Reviews)", image: "/g2.png" },
  ],
  "Our Packages": [
    { name: "Basic Package", description: "Haircut + Basic styling", duration: "45 mins", price: "LKR 2000.00", reviews: "★ 4.5 (156 Reviews)", image: "/p1.png" },
    { name: "Premium Package", description: "Haircut + Styling + Beard trim", duration: "75 mins", price: "LKR 3500.00", reviews: "★ 4.7 (89 Reviews)", image: "/p2.png" },
  ]
};

function BookingModal({ isOpen, onClose }) {
  const [expandedSections, setExpandedSections] = useState({ "Haircuts": true });
  const [selectedService, setSelectedService] = useState(null);

  const toggleSection = (sectionName) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
  };

  if (!isOpen) return null;

  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="booking-modal-header">
          <h2>Book Appointment</h2>
          <button className="booking-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Step Indicator */}
        <div className="booking-step">
          <span>Step 1 - Select Service</span>
        </div>

        {/* Services Sections */}
        <div className="booking-services">
          {Object.entries(servicesData).map(([sectionName, services]) => (
            <div key={sectionName} className="booking-section">
              <div 
                className="booking-section-header"
                onClick={() => toggleSection(sectionName)}
              >
                <span>{sectionName}</span>
                <span className={`booking-expand-icon ${expandedSections[sectionName] ? 'expanded' : ''}`}>
                  +
                </span>
              </div>

              {expandedSections[sectionName] && (
                <div className="booking-services-grid">
                  {services.map((service, index) => (
                    <div 
                      key={index} 
                      className={`booking-service-card ${selectedService?.name === service.name ? 'selected' : ''}`}
                      onClick={() => handleServiceSelect(service)}
                    >
                      <div className="booking-service-image-wrapper">
                        <img src={service.image} alt={service.name} className="booking-service-image" />
                      </div>
                      <h3>{service.name}</h3>
                      <p className="booking-service-description">{service.description}</p>
                      <p className="booking-service-duration-price">{service.duration} | {service.price}</p>
                      <p className="booking-service-reviews">{service.reviews}</p>
                      <button className="booking-select-btn">Select</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Buttons */}
        <div className="booking-modal-footer">
          <button className="booking-cancel-btn" onClick={onClose}>Cancel</button>
          <button className="booking-next-btn">
            Next <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
