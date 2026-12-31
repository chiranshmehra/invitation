import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function computeTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

/**
 * Live 4-column countdown timer matching 00:26–00:27.
 */
export function CountdownSection({ heading, subtitle, targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { value: pad(timeLeft.days), label: "Days" },
    { value: pad(timeLeft.hours), label: "Hours" },
    { value: pad(timeLeft.minutes), label: "Minutes" },
    { value: pad(timeLeft.seconds), label: "Seconds" },
  ];

  return (
    <section className="countdown-section" id="countdown">
      <div className="section-inner">
        <motion.h2
          className="section-heading countdown-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
        >
          {heading}
        </motion.h2>
        <motion.p
          className="countdown-subtitle"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>

        <div className="countdown-grid" role="timer" aria-live="polite">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              className="countdown-unit"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
            >
              <span className="countdown-value">{unit.value}</span>
              <span className="countdown-label">{unit.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
