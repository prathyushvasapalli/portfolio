import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content glass-card">
          <h1>Hi, I'm Prathyush</h1>
          <h2>Full-Stack Developer</h2>
          <p>
            I build dynamic, beautiful, and performant web applications using modern technologies. 
            Welcome to my personal portfolio.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">View My Work</Link>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
