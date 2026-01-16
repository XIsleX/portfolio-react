import React from 'react';
import './Projects.css';

import bookingHub from '../assets/kodekiddo_booking_hub.png'; 
import accountBooking from '../assets/kodekiddo_account_booking.png'; 
import notesCalendar from '../assets/notes_calendar.webp';
import notesEditor from '../assets/notes_editor.webp';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "Kodekiddo Account Booking System",
      tech: "Google Apps Script, HTML, CSS",
      description: "Developed a robust internal web application for Kodekiddo to manage account bookings and platform usage, solving an operational problem with a custom Google Script solution. Features include a secure login, account booking forms, and a view/filter section for current bookings.",
      images: [
        { src: bookingHub, alt: "Booking Hub Menu" },
        { src: accountBooking, alt: "Account Booking Form" },
      ],
      link: "https://script.google.com/home/projects/1v_Q02Q3oLtr96RssPTHektA7f3oYorWD6NAlbWOHLmx6m0TcLai0Ud_t/edit",
      linkText: "View Project Source (Google Script)",
    },
    {
      id: 2,
      title: "Notes Mobile Application",
      tech: "Android Studio, Java, Mobile UI/UX",
      description: "A secure and user-friendly mobile application built using Android Studio designed for journaling and note-taking. It features a calendar-based interface for easy organization and an intuitive text editor for recording daily thoughts and biology notes.",
      images: [
        { src: notesCalendar, alt: "Notes App Calendar View"},
        { src: notesEditor, alt: "Notes App Editor View"},
      ],
      link: "https://github.com/XIsleX/notes-application",
      linkText: "View GitHub Repository",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectsData.map(project => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-tech">{project.tech}</p>
            <p>{project.description}</p>
            
            {/* Project Images */}
            <div className="project-images">
              {project.images.map((img, index) => (
                <img 
                  key={index} 
                  src={img.src} 
                  alt={img.alt} 
                  className="project-image" 
                />
              ))}
            </div>

            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link-btn"
            >
              {project.linkText}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;