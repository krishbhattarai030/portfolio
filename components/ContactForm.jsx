import React, { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const tokenResponse = await fetch("/api/csrf/", {
        credentials: "same-origin",
      });
      if (!tokenResponse.ok)
        throw new Error("Could not connect to the server.");
      const { csrfToken } = await tokenResponse.json();
      const response = await fetch("/api/messages/", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Could not send your message.");
      form.reset();
      setStatus({
        type: "success",
        message: "Your message was saved. Thank you!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not connect. Try again.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h3>Send a message</h3>
      <label>
        Your name
        <input
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
        />
      </label>
      <label>
        Your email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
        />
      </label>
      <button
        className="button primary"
        type="submit"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Sending..." : "Send message"}
      </button>
      <p role="status" className={"form-status " + status.type}>
        {status.message}
      </p>
    </form>
  );
}
