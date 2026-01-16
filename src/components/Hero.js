import React from 'react'
import './Hero.css';
import profileHero from '../assets/profile-hero.jpg';

const Hero = () => {
    return (
        <section className = "hero-section">
            <div className = "hero-content">
                <h1>Hi, Ravel Jonathan!</h1>
                <p>Frontend Developer & Google Apps Script Enthusiast</p>
                <div className = 'hero-buttons'>
                    <a href = "https://github.com/XIsleX" target = '_blank' rel = "noopener noreferrer" className = "btn primary-btn">
                    GitHub
                    </a>
                    <a href = "#projects" className = "btn secondary-btn">
                        Projects
                    </a>
                    <a href = "#contact" className = "btn primary-btn">
                        Contact Me
                    </a>
                </div>
            </div>
            <div className = "hero-image-container">
                <img src = {profileHero} alt = "Ravel Jonathan - Portfolio" className = "hero-profile-image"/>
            </div>
        </section>
    );
};

export default Hero;