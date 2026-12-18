import React from "react";

function Section({ id, title, shaded = false, children }) {
  return (
    <section id={id} className={"section" + (shaded ? " shaded" : "")}>
      <div className="inner">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default Section;
