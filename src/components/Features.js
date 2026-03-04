import React from "react";
import "./Features.css";

function Features() {
  return (
    <section className="features">
      <h2>Why Adopt With Us?</h2>
      <div className="feature-cards">
        <div className="card">
          <h3>❤️ Save a Life</h3>
          <p>Every adoption helps reduce the number of homeless pets.</p>
        </div>
        <div className="card">
          <h3>🏡 Loving Homes</h3>
          <p>We ensure pets go to safe and caring families.</p>
        </div>
        <div className="card">
          <h3>🌍 Community Impact</h3>
          <p>Be part of a bigger mission to help animals everywhere.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
