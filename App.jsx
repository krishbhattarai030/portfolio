import React, { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import PortfolioFAQ from "./components/PortfolioFAQ.jsx";
import { portfolio } from "./content.js";

const pages = {
  home: Hero,
  about: About,
  experience: Experience,
  education: Education,
  projects: Projects,
  contact: Contact,
};

function getCurrentPage() {
  const hashPage = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  const pathPage = window.location.pathname.split("/").filter(Boolean).pop();
  if (window.location.hash) return Object.hasOwn(pages, hashPage) ? hashPage : "home";
  return Object.hasOwn(pages, pathPage) ? pathPage : "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("krish-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    function onHashChange() {
      setCurrentPage(getCurrentPage());
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("krish-theme", theme);
    } catch {
      // The theme still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const title = currentPage === "home"
      ? "Portfolio"
      : currentPage[0].toUpperCase() + currentPage.slice(1);
    document.title = portfolio.name + " | " + title;
  }, [currentPage]);

  const Page = pages[currentPage];
  return (
    <>
      <Header
        currentPage={currentPage}
        theme={theme}
        onThemeChange={() => setTheme((previous) => previous === "light" ? "dark" : "light")}
      />
      <main><Page /></main>
      <footer>
        <span>{portfolio.name}</span>
        <span>&copy; {new Date().getFullYear()} &middot; Portfolio</span>
      </footer>
      <PortfolioFAQ />
    </>
  );
}