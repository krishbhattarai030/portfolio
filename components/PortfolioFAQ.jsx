import React, { useEffect, useState } from "react";
import { portfolio } from "../content.js";

function PortfolioFAQ() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    "Hi! Choose a topic to learn more about Krish.",
  ]);
  const answers = {
    About: portfolio.about,
    Experience: portfolio.experience.length
      ? portfolio.experience
          .map((item) => item.title + " at " + item.organization)
          .join(". ")
      : "Experience details are coming soon.",
    Education: portfolio.education
      .map((item) => item.title + " at " + item.organization)
      .join(". "),
    Projects: portfolio.projects.length
      ? portfolio.projects.map((item) => item.title).join(", ")
      : "Project updates are coming soon. Visit the Projects section for the GitHub link.",
    Contact: "Email " + portfolio.email + " or call " + portfolio.phone + ".",
  };

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="chat-wrap">
        {!open && (
          <button className="chat-prompt" onClick={() => setOpen(true)}>
            Ask about Krish
          </button>
        )}
        <button
          className="chat-toggle"
          aria-label="Toggle portfolio FAQ"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 5h16v11H9l-5 4V5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {open && (
        <aside className="panel" aria-label="Portfolio FAQ">
          <div className="panel-head">
            <strong>Portfolio FAQ</strong>
            <button
              className="close"
              aria-label="Close FAQ"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="messages" aria-live="polite">
            {messages.map((message, index) => (
              <p key={index}>{message}</p>
            ))}
          </div>
          <div className="topics">
            {Object.keys(answers).map((topic) => (
              <button
                key={topic}
                onClick={() =>
                  setMessages((previous) => [...previous, answers[topic]])
                }
              >
                {topic}
              </button>
            ))}
          </div>
        </aside>
      )}
    </>
  );
}

export default PortfolioFAQ;
