import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal snap-style card carousel with tilted faded neighbor cards,
 * active centered photo, circular arrow buttons, caption, and counter
 * (00:31–00:35 of reference video).
 */
export default function GalleryCarousel({ eyebrow = "memories to keep", title = "Our Gallery", items = [] }) {
  const [active, setActive] = useState(0);
  const total = items.length;

  if (!total) return null;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  // Compute circular shortest offset (-2, -1, 0, +1, +2)
  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="gallery-carousel-section" id="gallery">
      <div className="section-head-center">
        <p className="eyebrow-script">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
      </div>

      <div className="carousel-stage">
        <button
          type="button"
          className="carousel-arrow carousel-arrow--left"
          onClick={prev}
          aria-label="Previous photo"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="carousel-deck">
          {items.map((item, idx) => {
            const offset = getOffset(idx);
            const isVisible = Math.abs(offset) <= 1;
            const isActive = offset === 0;

            return (
              <motion.figure
                key={`${item.caption}-${idx}`}
                className={`carousel-card ${isActive ? "is-active" : ""}`}
                initial={false}
                animate={{
                  x: offset * 155,
                  scale: isActive ? 1 : 0.84,
                  rotate: offset * 6,
                  opacity: isActive ? 1 : isVisible ? 0.56 : 0,
                  zIndex: isActive ? 4 : isVisible ? 2 : 0,
                }}
                transition={{ type: "spring", stiffness: 240, damping: 26 }}
                onClick={() => !isActive && setActive(idx)}
                style={{ pointerEvents: isVisible ? "auto" : "none" }}
              >
                <div className="carousel-card__frame">
                  <img src={item.src} alt={item.caption} loading="lazy" />
                </div>
              </motion.figure>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow--right"
          onClick={next}
          aria-label="Next photo"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="carousel-caption-row">
        <p className="carousel-caption">{items[active]?.caption}</p>
        <p className="carousel-counter">
          {active + 1} / {total}
        </p>
      </div>
    </section>
  );
}
