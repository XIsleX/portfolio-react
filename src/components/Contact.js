import React from 'react';
import './Contact.css';
// Import the icons we need
import { FaEnvelope, FaPhone, FaInstagram } from 'react-icons/fa'; 

const Contact = () => {
  // Your contact details
  const email = "raveljonathan.zhang@gmail.com";
  const phone = "089618186161";
  const instagram = "https://www.instagram.com/ravel_jonathan/";

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Get In Touch</h2>
        <p>I'm currently working and always open to new opportunities or collaborations. Feel free to reach out!</p>
        
        <div className="contact-details">
          <div className="contact-item">
            <FaEnvelope size={24} className="contact-icon" /> {/* Email Icon */}
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <div className="contact-item">
            <FaPhone size={24} className="contact-icon" /> {/* Phone Icon */}
            <a href={`tel:${phone}`}>{phone}</a>
          </div>
          <div className="contact-item">
            <FaInstagram size={24} className="contact-icon" /> {/* Instagram Icon */}
            <a href={instagram} target="_blank" rel="noopener noreferrer">@ravel_jonathan</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;