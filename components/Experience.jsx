import React from "react";
import Section from "./Section.jsx";
import { portfolio } from "../content.js";

export default function Experience() {
  return (
    <Section
      id="experience"
      number="02"
      label="Professional background"
      title="Experience"
      shaded
    >
      {portfolio.experience.length ? (
        portfolio.experience.map((item) => (
          <article className="entry" key={item.title + item.organization}>
            <h3>{item.title}</h3>
            <p>{[item.organization, item.date].filter(Boolean).join(" · ")}</p>
            {item.description && <p>{item.description}</p>}
          </article>
        ))
      ) : (
        <article className="entry">
          <h3>Experience coming soon</h3>
          <p>Internships and professional experience will appear here.</p>
        </article>
      )}
    </Section>
  );
}
