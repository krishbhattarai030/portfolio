import React from "react";
import { portfolio } from "../content.js";
import Section from "./Section.jsx";

function Projects() {
  return (
    <Section id="projects" number="04" label="Selected work" title="Projects">
      <div className="projects">
        {portfolio.projects.length ? (
          portfolio.projects.map((project) => (
            <article className="project" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  View project ↗
                </a>
              )}
            </article>
          ))
        ) : (
          <article className="project empty-project">
            <h3>Project updates coming soon</h3>
            <p>Explore my GitHub profile for code and future work.</p>
            <a
              href={portfolio.socials[0].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GitHub ↗
            </a>
          </article>
        )}
      </div>
    </Section>
  );
}

export default Projects;
