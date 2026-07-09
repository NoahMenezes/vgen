"use client";

import { useState } from "react";
import { SITE } from "@/lib/site-content";
import styles from "./site.module.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;
    if (!name || !email || !phone) {
      alert("Please fill in name, email, and phone.");
      return;
    }

    const text = [
      "Hi there! I'm interested in your services.",
      "",
      `• Name: ${name}`,
      `• Email: ${email}`,
      `• Phone: ${phone}`,
      message ? `• Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="Your name"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          placeholder="you@domain.com"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={onChange}
          placeholder="+91 XXXXX XXXXX"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Project notes (optional)</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={onChange}
          placeholder="What are you building?"
        />
      </div>
      <button type="submit" className={styles.submit}>
        Continue on WhatsApp
      </button>
      <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
        Or email{" "}
        <a
          href={`mailto:${SITE.email}`}
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          {SITE.email}
        </a>
      </p>
    </form>
  );
}
