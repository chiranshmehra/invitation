import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

function PosterOrnament() {
  return (
    <div className="poster-ornament" aria-hidden="true">
      <span className="poster-ornament__line" />
      <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
        <path d="M10 1L14 5L10 9L6 5L10 1Z" stroke="#d9b473" strokeWidth="1" />
        <circle cx="10" cy="5" r="1.4" fill="#d9b473" />
      </svg>
      <span className="poster-ornament__line" />
    </div>
  );
}

/**
 * 4 full-width illustrated wedding event posters seamlessly connected
 * to deep royal maroon gold-bordered detail cards (00:18–00:30 of reference video).
 */
export default function CelebrationsSection({ eyebrow, title, subtitle, events }) {
  return (
    <section className="celebrations-section" id="celebrations">
      <div className="celebrations-header">
        <p className="eyebrow-script">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
        {subtitle && <p className="section-subcopy">{subtitle}</p>}
      </div>

      <div className="posters-stack">
        {events.map((event) => (
          <motion.article
            key={event.name}
            className="event-poster"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.14 }}
          >
            {/* Full-bleed vertical painted illustration fading seamlessly into maroon */}
            <div className="event-poster__media">
              <img
                src={event.image}
                alt={`${event.name} celebration illustration`}
                loading="lazy"
              />
              <div className="event-poster__fade" aria-hidden="true" />
            </div>

            {/* Royal maroon ornate gold-bordered detail card */}
            <div className="event-poster__card">
              <div className="event-poster__frame">
                <span className="corner-dot corner-dot--tl" aria-hidden="true" />
                <span className="corner-dot corner-dot--tr" aria-hidden="true" />
                <span className="corner-dot corner-dot--bl" aria-hidden="true" />
                <span className="corner-dot corner-dot--br" aria-hidden="true" />

                <p className="event-poster__date">{event.date}</p>
                <h3 className="event-poster__title">{event.name}</h3>

                <PosterOrnament />

                <div className="event-poster__meta">
                  <div className="meta-row">
                    <span className="meta-label">TIME</span>
                    <span className="meta-value">{event.time}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">VENUE</span>
                    <span className="meta-value">{event.venue}</span>
                  </div>
                  {event.attire && (
                    <div className="meta-row">
                      <span className="meta-label">ATTIRE</span>
                      <span className="meta-value">{event.attire}</span>
                    </div>
                  )}
                </div>

                {event.description && (
                  <p className="event-poster__desc">{event.description}</p>
                )}

                {event.timings && event.timings.length > 0 && (
                  <div className="event-timings">
                    <p className="event-timings__label">ORDER OF RITUALS</p>
                    <div className="event-timings__grid">
                      {event.timings.map((slot) => (
                        <div key={slot.label} className="timing-chip">
                          <span className="timing-chip__name">{slot.label}</span>
                          <span className="timing-chip__time">{slot.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.mapUrl && (
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="poster-cta"
                  >
                    <MapPin size={13} aria-hidden="true" />
                    <span>VIEW LOCATION</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
