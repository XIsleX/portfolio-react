import React from 'react';
import './About.css'; 

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            I am a student of **Bina Nusantara University**, where I studied Computer Science. My passion for technology drives me to continually learn and improve my skills, particularly in **frontend development**. I have a keen interest in **cybersecurity**, aiming to integrate secure practices into my development work. I'm excited to contribute to innovative projects and collaborate with like-minded individuals in the tech community.
          </p>
          <ul className="skills-list">
            <li>🖥️ Frontend Development (React.js)</li>
            <li>⚙️ Google Apps Script</li>
            <li>📱 Mobile Development (Android Studio)</li>
            <li>🔒 Cybersecurity Principles</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;