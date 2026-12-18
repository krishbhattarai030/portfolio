import React from "react";
import { portfolio } from "../content.js";
import Section from "./Section.jsx";

function Education() {
  return (
    <Section id="education" number="03" label="Background" title="Education" shaded>
      <div className="education-list">
        {portfolio.education.map((item) => (
          <article className="entry education-card" key={item.title + item.organization}>
            <h3>{item.title}</h3>
            <p className="education-school">{item.organization}</p>
            <dl className="education-facts">
              {item.year && <div><dt>Completion</dt><dd>{item.year}</dd></div>}
              {item.status && <div><dt>Status</dt><dd>{item.status}</dd></div>}
              {item.board && <div><dt>Board</dt><dd>{item.board}</dd></div>}
              {item.university && <div><dt>University</dt><dd>{item.university}</dd></div>}
              {item.stream && <div><dt>Stream</dt><dd>{item.stream}</dd></div>}
              {item.gpa && <div><dt>GPA</dt><dd>{item.gpa}</dd></div>}
            </dl>
            {item.semesterGpas && (
              <div className="semester-results">
                <h4>Semester GPA</h4>
                <div className="tags">
                  {item.semesterGpas.map(({ semester, gpa }) => (
                    <span className="tag" key={semester}>Semester {semester} · {gpa}</span>
                  ))}
                </div>
              </div>
            )}
            {item.achievement && <p className="academic-achievement">{item.achievement}</p>}
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Education;
