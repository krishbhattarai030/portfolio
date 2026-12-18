import React from "react";
import { portfolio } from "../content.js";

const links = [
  ["home", "Home", "#/"],
  ["about", "About", "#/about"],
  ["experience", "Experience", "#/experience"],
  ["education", "Education", "#/education"],
  ["projects", "Projects", "#/projects"],
  ["contact", "Contact", "#/contact"],
];

function Header({ currentPage, theme, onThemeChange }) {
  return (
    <header className="header">
      <div className="header-inner">
        <nav id="nav" aria-label="Main navigation">
          {links.map(([id, label, href]) => (
            <a
              key={id}
              href={href}
              className={(currentPage === id ? "active " : "") + (id === "contact" ? "nav-contact" : "")}
              aria-current={currentPage === id ? "page" : undefined}
            >
              {label}{id === "contact" && <span> ↗</span>}
            </a>
          ))}
          <button
            className="theme"
            aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " theme"}
            onClick={onThemeChange}
          >
            {theme === "dark" ? "☾" : "☼"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
