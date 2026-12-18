import React from "react";
import { portfolio } from "../content.js";
import Section from "./Section.jsx";

function About() {
  return (
    <Section id="about" number="01" label="Introduction" title="About me">
      <div className="about-grid">
        <p className="lead">{portfolio.about}</p>
        <div className="skill-box">
          <h3>Areas of interest</h3>
          <div className="tags">
            {portfolio.interests.map((interest) => (
              <span className="tag" key={interest}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;
