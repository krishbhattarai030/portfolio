import React from "react";
import { portfolio } from "../content.js";
import SocialLinks from "./SocialLinks.jsx";

function Hero() {
  const [firstName, ...rest] = portfolio.name.split(" ");
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hello">Hello, I’m</p>
          <h1>
            {firstName}
            <br />
            {rest.join(" ")}
            <span className="period">.</span>
          </h1>
          <p className="hero-intro">
            Curious about intelligent systems. Building practical solutions
            through <strong>AI and data.</strong>
          </p>
          <div className="actions">
            <a className="button primary" href="#/projects">
              Explore projects <span>↗</span>
            </a>
            <a className="button secondary" href="#/contact">
              Get in touch <span>→</span>
            </a>
          </div>
          <SocialLinks />
        </div>
        <div className="visual" aria-label={"Portrait of " + portfolio.name}>
          <img src={__PROFILE_URL__} alt={portfolio.name} className="profile-photo" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
