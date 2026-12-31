import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink, CheckCircle2, ChevronDown } from "lucide-react";
import { SunburstDivider } from "./Ornaments";

/**
 * Venue Map + Dress Code/Locations + Minimal RSVP Card (matching 00:25–00:26).
 */
export function VenueRsvpSection({ venue, rsvpTitle }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [guestName, setGuestName] = useState("");
  const [guestsCount, setGuestsCount] = useState("2");
  const [attending, setAttending] = useState("yes");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="venue-rsvp-section" id="venue">
      <div className="section-inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {venue.heading}
        </motion.h2>

        <div className="venue-grid">
          {/* Left: Embedded Interactive Map with dark floating tooltip */}
          <motion.div
            className="map-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08 }}
          >
            <iframe
              title="Wedding venue map"
              src={venue.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="map-tooltip"
              href={venue.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={15} />
              <span>
                <strong>{venue.name}</strong>
                <small>{venue.address}</small>
              </span>
              <ExternalLink size={13} className="map-tooltip-ext" />
            </a>
          </motion.div>

          {/* Right: Dress Code / Locations soft peach accordion cards */}
          <motion.div
            className="dresscode-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.16 }}
          >
            <h3 className="dresscode-title">{venue.dressCodeTitle}</h3>
            <div className="location-list">
              {venue.locations.map((loc, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <button
                    key={loc.label}
                    type="button"
                    className={`location-pill ${isOpen ? "is-open" : ""}`}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <div className="location-pill-head">
                      <span>{loc.label}</span>
                      <ChevronDown
                        size={16}
                        className={`location-chevron ${isOpen ? "is-rotated" : ""}`}
                      />
                    </div>
                    {isOpen && <p className="location-pill-detail">{loc.detail}</p>}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Floating minimal white RSVP card with sage pill button */}
        <motion.div
          className="rsvp-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <h3 className="rsvp-title">{rsvpTitle}</h3>

          {submitted ? (
            <div className="rsvp-success">
              <CheckCircle2 size={28} />
              <p>
                Thank you, <strong>{guestName}</strong>! Your response has been noted with love.
              </p>
              <button
                type="button"
                className="rsvp-reset"
                onClick={() => {
                  setSubmitted(false);
                  setGuestName("");
                }}
              >
                Update response
              </button>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Full Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
                aria-label="Your Full Name"
              />
              <div className="rsvp-row">
                <select
                  value={attending}
                  onChange={(e) => setAttending(e.target.value)}
                  aria-label="Attendance"
                >
                  <option value="yes">Joyfully Attending</option>
                  <option value="no">Sending Warm Wishes</option>
                </select>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(e.target.value)}
                  aria-label="Number of guests"
                  disabled={attending === "no"}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>
              <button type="submit" className="rsvp-submit">
                Confirm Attendance
              </button>
            </form>
          )}
        </motion.div>

        <SunburstDivider className="venue-sunburst" />
      </div>
    </section>
  );
}
