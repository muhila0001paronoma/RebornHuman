import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";

const servicesList = [
  "Haircuts",
  "Beard Shaving", 
  "Hair Styling & Grooming",
  "Facial & Skin Care",
  "Special Grooming",
  "Our Packages",
];

const haircutCards = [
  { name: "Classic Haircut", description: "Professional Haircut with styling finish", duration: "30 mins", price: "LKR 1500.00", reviews: "★ 4.8 (120 Reviews)", image: "/h1.png" },
  { name: "Taper Fade Haircut", description: "Modern low/high fade for sharp look", duration: "40 mins", price: "LKR 1900.00", reviews: "★ 4.6 (43 Reviews)", image: "/h2.png" },
  { name: "Undercut", description: "Trendy undercut with style finish", duration: "40 mins", price: "LKR 2200.00", reviews: "★ 4.5 (230 Reviews)", image: "/h3.png" },
  { name: "Scissor Cut", description: "Layered scissor cut for natural style", duration: "45 mins", price: "LKR 3000.00", reviews: "★ 4.3 (21 Reviews)", image: "/h4.png" },
  { name: "Buzz Cut", description: "Simple clean clipper cut", duration: "20 mins", price: "LKR 1000.00", reviews: "★ 4.5 (423 Reviews)", image: "/h5.png" },
];

const beardShavingCards = [
  { name: "Beard Trim", description: "Clean shape & trim", duration: "20 mins", price: "LKR 1000.00", reviews: "★ 4.8 (120 Reviews)", image: "/b1.png" },
  { name: "Beard Styling", description: "Lineup & contour styling", duration: "30 mins", price: "LKR 1500.00", reviews: "★ 4.6 (43 Reviews)", image: "/b2.png" },
  { name: "Beard & Moustache Pack", description: "Full beard grooming", duration: "40 mins", price: "LKR 1800.00", reviews: "★ 4.5 (230 Reviews)", image: "/b3.png" },
  { name: "Hot Towel Shave", description: "Traditional shave with hot towel", duration: "30 mins", price: "LKR 1200.00", reviews: "★ 4.3 (21 Reviews)", image: "/b4.png" },
  { name: "Luxury Shave", description: "Shave + skincare treatment", duration: "40 mins", price: "LKR 3500.00", reviews: "★ 4.5 (423 Reviews)", image: "/b5.png" },
  { name: "Beard Colouring", description: "Style & coverage colouring", duration: "30 mins", price: "LKR 1500.00", reviews: "★ 4.4 (50 Reviews)", image: "/b1.png" },
];

const hairStylingCards = [
  { name: "Hair wash & Blow dry", description: "Refresh & style finish", duration: "20 mins", price: "LKR 800.00", reviews: "★ 4.4 (239 Reviews)", image: "/hs1.png" },
  { name: "Hair Styling", description: "Event-ready look", duration: "15 mins", price: "LKR 750.00", reviews: "★ 4.6 (54 Reviews)", image: "/hs2.png" },
  { name: "Hair Coloring", description: "Natural or fashion colors", duration: "10 mins", price: "LKR 900.00", reviews: "★ 4.5 (456 Reviews)", image: "/hs3.png" },
  { name: "Hair Treatment", description: "Anti-dandruff & scalp care", duration: "45 mins", price: "LKR 2500.00", reviews: "★ 4.3 (21 Reviews)", image: "/hs4.png" },
];

const facialCards = [
  { name: "Express Facial", description: "Quick refresh", duration: "20 mins", price: "LKR 2000.00", reviews: "★ 4.7 (103 Reviews)", image: "/f1.png" },
  { name: "Deep Cleansing Facial", description: "Removes dirt & blackheads", duration: "45 mins", price: "LKR 3000.00", reviews: "★ 4.8 (14 Reviews)", image: "/f2.png" },
  { name: "Anti-aging Facial", description: "Hydration + Rejuvenation", duration: "60 mins", price: "LKR 4350.00", reviews: "★ 4.8 (8 Reviews)", image: "/f3.png" },
  { name: "Gold Facial", description: "Luxury glowing treatment", duration: "80 mins", price: "LKR 5500.00", reviews: "★ 4.0 (2 Reviews)", image: "/f4.png" },
  { name: "Face Mask Treatment", description: "Brightening / hydration mask", duration: "20 mins", price: "LKR 1500.00", reviews: "★ 4.5 (5 Reviews)", image: "/f5.png" },
];

const specialGroomingCards = [
  { name: "Wedding Package", description: "Complete grooming for special day", duration: "120 mins", price: "LKR 8000.00", reviews: "★ 4.9 (25 Reviews)", image: "/g1.png" },
  { name: "Executive Package", description: "Premium business look", duration: "90 mins", price: "LKR 6000.00", reviews: "★ 4.7 (45 Reviews)", image: "/g2.png" },
  { name: "Party Package", description: "Stylish look for events", duration: "75 mins", price: "LKR 4500.00", reviews: "★ 4.6 (78 Reviews)", image: "/g3.png" },
  { name: "VIP Treatment", description: "Luxury complete service", duration: "150 mins", price: "LKR 12000.00", reviews: "★ 4.8 (12 Reviews)", image: "/g4.png" },
];

const packageCards = [
  { name: "Basic Package", description: "Haircut + Basic styling", duration: "45 mins", price: "LKR 2000.00", reviews: "★ 4.5 (156 Reviews)", image: "/p1.png" },
  { name: "Premium Package", description: "Haircut + Styling + Beard trim", duration: "75 mins", price: "LKR 3500.00", reviews: "★ 4.7 (89 Reviews)", image: "/p2.png" },
  { name: "Deluxe Package", description: "Complete grooming + Facial", duration: "120 mins", price: "LKR 6000.00", reviews: "★ 4.8 (34 Reviews)", image: "/p3.png" },
  { name: "Ultimate Package", description: "All services + Premium products", duration: "180 mins", price: "LKR 10000.00", reviews: "★ 4.9 (18 Reviews)", image: "/p4.png" },
];

function Services({ onSignIn, onProducts, onAbout, onHome, onContact }) {
  const [activeService, setActiveService] = useState("Haircuts");

  const getServiceCards = () => {
    switch (activeService) {
      case "Haircuts":
        return haircutCards;
      case "Beard Shaving":
        return beardShavingCards;
      case "Hair Styling & Grooming":
        return hairStylingCards;
      case "Facial & Skin Care":
        return facialCards;
      case "Special Grooming":
        return specialGroomingCards;
      case "Our Packages":
        return packageCards;
      default:
        return haircutCards;
    }
  };

  const getServiceTitle = () => {
    switch (activeService) {
      case "Haircuts":
        return "Hair Cuts";
      case "Beard Shaving":
        return "Beard Shaving Services";
      case "Hair Styling & Grooming":
        return "Hair Styling & Grooming";
      case "Facial & Skin Care":
        return "Facial & Skin Care Services";
      case "Special Grooming":
        return "Special Grooming Services";
      case "Our Packages":
        return "Our Packages";
      default:
        return "Our Services";
    }
  };

  const getServiceDescription = () => {
    switch (activeService) {
      case "Haircuts":
        return "Expert grooming tailored for your style and confidence";
      case "Beard Shaving":
        return "Expert beard grooming tailored for your style and confidence";
      case "Hair Styling & Grooming":
        return "Expert grooming tailored for your style and confidence";
      case "Facial & Skin Care":
        return "Expert facial and skincare tailored for your confidence and glow";
      case "Special Grooming":
        return "Special occasion grooming for your most important moments";
      case "Our Packages":
        return "Complete grooming packages for every need and budget";
      default:
        return "Expert grooming tailored for your style and confidence";
    }
  };

  return (
    <div className="services-page">
      <Navbar onSignIn={onSignIn} onProducts={onProducts} onAbout={onAbout} onHome={onHome} onContact={onContact} />

      {/* Hero Section */}
      <section className="services-hero">
        <h1>{getServiceTitle()}</h1>
        <p>{getServiceDescription()}</p>
        <button className="services-hero-btn">Book Appointment</button>
      </section>

      <div className="services-content">
        {/* Left Sidebar */}
        <aside className="services-sidebar">
          {servicesList.map((service, index) => (
            <button
              key={index}
              onClick={() => setActiveService(service)}
              className={`services-service-type ${activeService === service ? "active" : ""}`}
            >
              {service}
            </button>
          ))}
        </aside>

        {/* Right Service Cards */}
        <div className="services-grid">
          {getServiceCards().map((card, index) => (
            <div key={index} className="services-service-card">
              <div className="services-service-image-wrapper">
                <img
                  src={card.image}
                  alt={card.name}
                  className="services-service-image"
                />
              </div>
              <h3>{card.name}</h3>
              <p className="services-description">{card.description}</p>
              <p className="services-duration-price">{card.duration} | {card.price}</p>
              <p className="services-reviews">{card.reviews}</p>
              <div className="services-book-btn">Book Now</div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Services;
