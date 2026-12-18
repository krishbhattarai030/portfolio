import React from "react";
import { portfolio } from "../content.js";
import Section from "./Section.jsx";
import SocialLinks from "./SocialLinks.jsx";
import ContactForm from "./ContactForm.jsx";

function Contact() {
  return (
    <Section
      id="contact"
      number="05"
      label="Say hello"
      title="Let’s connect."
      shaded
    >
      <p className="lead">
        For opportunities, collaborations or a conversation about technology,
        reach out.
      </p>
      <div className="actions">
        <a className="button primary" href={"mailto:" + portfolio.email}>
          Email me ↗
        </a>
        <a className="button secondary" href={"tel:" + portfolio.phone}>
          Call {portfolio.phone}
        </a>
      </div>
      <SocialLinks />
      {!__STATIC_HOST__ && <ContactForm />}
    </Section>
  );
}

export default Contact;
