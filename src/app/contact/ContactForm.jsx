"use client";
// The submit reuses the site's text-and-bolt button styles on a real
// <button> - the Button component itself is a link and can't submit.
import "@/components/Button/Button.css";
import { useState } from "react";
import { HiLightningBolt } from "react-icons/hi";

const STUDIO_EMAIL = "hi@platedstories.com";

// Posts to the site's own route, which emails it over the studio's SMTP
// account - see src/app/api/contact/route.js for the settings it needs.
const ENDPOINT = "/api/contact";

// The same three niches the work page is organised by, and the same three
// services listed beside the form - the form asks in the site's own terms.
const CATEGORIES = [
  "Food & Beverages",
  "Luxury & Fashion",
  "Real Estate & Architecture",
  "Something else",
];

const SERVICES = ["Content Curation", "Creative Direction", "Shooting & Editing"];

const EMPTY = {
  name: "",
  brand: "",
  email: "",
  phone: "",
  category: "",
  services: [],
  message: "",
};

const ContactForm = () => {
  const [data, setData] = useState(EMPTY);
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");
  const [errorText, setErrorText] = useState("");
  const [categoryMissing, setCategoryMissing] = useState(false);
  // Honeypot - hidden from people, filled in by bots; the server drops it.
  const [website, setWebsite] = useState("");

  const set = (field) => (e) =>
    setData((current) => ({ ...current, [field]: e.target.value }));

  const pickCategory = (category) => {
    setCategoryMissing(false);
    setData((current) => ({ ...current, category }));
  };

  const toggleService = (service) =>
    setData((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((s) => s !== service)
        : [...current.services, service],
    }));

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!data.category) {
      setCategoryMissing(true);
      return;
    }

    setStatus("sending");
    setErrorText("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "");
      setStatus("sent");
      setData(EMPTY);
    } catch (err) {
      setErrorText(err.message);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <p className="sm contact-form-index">Received</p>
        <h3 className="contact-form-title">
          Thank <span className="contact-accent">you</span>
        </h3>
        <p className="contact-form-note">
          Your message is with the studio. We read every one ourselves and
          will come back with a few questions and a time for a short call.
        </p>
        <button
          type="button"
          className="contact-form-reset sm"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-form-head">
        <p className="sm contact-form-index">Start a project</p>
        <p className="sm contact-form-index">* Required</p>
      </div>

      <h3 className="contact-form-title">
        Tell us your <span className="contact-accent">story</span>
      </h3>

      <div className="contact-form-row">
        <label className="contact-field">
          <span className="sm contact-label">Name *</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            required
            value={data.name}
            onChange={set("name")}
          />
        </label>

        <label className="contact-field">
          <span className="sm contact-label">Brand / Business</span>
          <input
            type="text"
            name="brand"
            autoComplete="organization"
            placeholder="Cafe, label or studio name"
            value={data.brand}
            onChange={set("brand")}
          />
        </label>
      </div>

      <div className="contact-form-row">
        <label className="contact-field">
          <span className="sm contact-label">Email *</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@yourbrand.com"
            required
            value={data.email}
            onChange={set("email")}
          />
        </label>

        <label className="contact-field">
          <span className="sm contact-label">Phone / WhatsApp</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={data.phone}
            onChange={set("phone")}
          />
        </label>
      </div>

      <fieldset className="contact-field">
        <legend className="sm contact-label">Your world *</legend>
        <div className="contact-pills">
          {CATEGORIES.map((category) => (
            <label
              className={`contact-pill${data.category === category ? " is-on" : ""}`}
              key={category}
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={data.category === category}
                onChange={() => pickCategory(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
        {categoryMissing ? (
          <p className="contact-error" role="alert">
            Pick the one closest to your brand.
          </p>
        ) : null}
      </fieldset>

      <fieldset className="contact-field">
        <legend className="sm contact-label">What you need</legend>
        <div className="contact-pills">
          {SERVICES.map((service) => (
            <label
              className={`contact-pill${
                data.services.includes(service) ? " is-on" : ""
              }`}
              key={service}
            >
              <input
                type="checkbox"
                name="services"
                value={service}
                checked={data.services.includes(service)}
                onChange={() => toggleService(service)}
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="contact-field">
        <span className="sm contact-label">Message *</span>
        <textarea
          name="message"
          rows={4}
          placeholder="What you make, who it's for, and what you'd like people to feel when they see it..."
          required
          data-lenis-prevent
          value={data.message}
          onChange={set("message")}
        />
      </label>

      <input
        type="text"
        name="website"
        className="contact-honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <div className="contact-form-foot">
        <p className="contact-form-note">
          We only use your details to reply to this message.
        </p>

        <button
          type="submit"
          className="button contact-submit"
          disabled={status === "sending"}
        >
          <span className="button-label">
            {status === "sending" ? "Sending..." : "Send message"}
          </span>
          <span className="button-icon">
            <span className="button-icon-inner">
              <HiLightningBolt size={12} />
            </span>
          </span>
        </button>
      </div>

      {status === "error" ? (
        <p className="contact-error" role="alert">
          {`${errorText || "That didn't go through."} Try again, or write to us at ${STUDIO_EMAIL}.`}
        </p>
      ) : null}
    </form>
  );
};

export default ContactForm;
