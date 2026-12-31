import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const ATTEND_OPTIONS = [
  { value: "Joyfully accepts", label: "Joyfully accepts" },
  { value: "Might attend", label: "Might attend" },
  { value: "Regretfully declines", label: "Regretfully declines" },
];

/**
 * Rounded cream parchment RSVP form matching 00:35–00:37 of the reference video.
 */
export default function RsvpSection({ eyebrow = "kindly reply", title = "Will you join us?" }) {
  const [form, setForm] = useState({
    name: "",
    attendance: "Joyfully accepts",
    phone: "",
    email: "",
    songRequest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="section-head-center">
        <p className="eyebrow-script">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
      </div>

      <motion.div
        className="rsvp-card-wrap"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {submitted ? (
          <div className="rsvp-success">
            <CheckCircle2 size={42} className="rsvp-success__icon" aria-hidden="true" />
            <h3>Thank you, {form.name}!</h3>
            <p>
              We&apos;ve received your RSVP (<strong>{form.attendance}</strong>). We can&apos;t wait
              to celebrate this auspicious occasion together!
            </p>
            <button
              type="button"
              className="rsvp-reset-btn"
              onClick={() => setSubmitted(false)}
            >
              Update response
            </button>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit}>
            <label className="rsvp-field">
              <span className="rsvp-label">
                YOUR NAME <span className="rsvp-req">*</span>
              </span>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </label>

            <div className="rsvp-field">
              <span className="rsvp-label">
                WILL YOU ATTEND? <span className="rsvp-req">*</span>
              </span>
              <div className="attend-grid" role="radiogroup" aria-label="Attendance choice">
                {ATTEND_OPTIONS.map((opt) => {
                  const selected = form.attendance === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`attend-pill ${selected ? "is-selected" : ""}`}
                      onClick={() => setForm((prev) => ({ ...prev, attendance: opt.value }))}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rsvp-two-col">
              <label className="rsvp-field">
                <span className="rsvp-label">PHONE</span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
              </label>

              <label className="rsvp-field">
                <span className="rsvp-label">EMAIL</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="rsvp-field">
              <span className="rsvp-label">ANY SONG REQUESTS FOR THE SANGEET?</span>
              <input
                type="text"
                name="songRequest"
                value={form.songRequest}
                onChange={handleChange}
                placeholder="Tell us the song that gets you dancing"
              />
            </label>

            <label className="rsvp-field">
              <span className="rsvp-label">MESSAGE FOR THE COUPLE (OPTIONAL)</span>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Share your blessings and wishes..."
              />
            </label>

            <button type="submit" className="rsvp-submit">
              <span>SEND RSVP</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
