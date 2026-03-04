import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about">

      {/* Hero Split Section */}
      <div className="about-hero-split">
        <div className="hero-text">
          <h1>About PetAdopt 🐾</h1>
          <p>We make pet adoption simple, joyful, and trustworthy. Our goal is to connect loving families with pets in need of a forever home.</p>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=700&q=80" alt="Happy pets" />
        </div>
      </div>
      {/* Mission / Vision / Values */}
      <div className="about-info-list">
        <div className="info-item">
          <h3>🐾 Mission</h3>
          <p>Reduce pet homelessness by making adoption accessible, transparent, and joyful.</p>
        </div>
        <div className="info-item">
          <h3>🌟 Vision</h3>
          <p>Every pet finds a loving home and every family gains a loyal companion.</p>
        </div>
        <div className="info-item">
          <h3>💚 Values</h3>
          <p>Compassion, transparency, community, and fun—ensuring happy adoption experiences.</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="about-cta">
        <h2>Find Your Furry Friend Today! 🐶🐱🐰</h2>
        <a href="/adopt" className="cta-btn">Adopt Now</a>
      </div>

    </section>
  );
}

export default About;
