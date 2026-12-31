import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Two-tier gallery section matching 00:23–00:24:
 * - Top row: continuous horizontal auto-scrolling thumbnail marquee strip
 * - Bottom row: full-width featured photo carousel with smooth crossfade
 */
export function GallerySection({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(id);
  }, [items.length]);

  if (!items.length) return null;

  const marqueeItems = [...items, ...items];
  const current = items[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="gallery-section" id="gallery">
      {/* Top infinite thumbnail marquee */}
      <div className="gallery-marquee" aria-label="Wedding memories strip">
        <div className="gallery-marquee-track">
          {marqueeItems.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              className={`marquee-thumb ${
                idx % items.length === activeIndex ? "is-active" : ""
              }`}
              onClick={() => setActiveIndex(idx % items.length)}
              aria-label={`View photo: ${item.caption}`}
            >
              <img src={item.src} alt={item.caption} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom full-width featured photo carousel */}
      <div className="gallery-featured">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            className="gallery-slide"
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35, scale: 0.99 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={current.src} alt={current.caption} />
            <div className="gallery-slide-vignette" />
            <p className="gallery-caption">{current.caption}</p>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          className="gallery-nav gallery-nav--prev"
          onClick={handlePrev}
          aria-label="Previous photo"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="gallery-nav gallery-nav--next"
          onClick={handleNext}
          aria-label="Next photo"
        >
          <ChevronRight size={20} />
        </button>

        <div className="gallery-dots" role="tablist" aria-label="Gallery slides">
          {items.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`gallery-dot ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
