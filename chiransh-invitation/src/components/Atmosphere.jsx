import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin antique-gold scroll progress hairline across the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Soft translucent sunrise clouds gliding horizontally behind the hero names.
 */
export function DriftingClouds() {
  return (
    <div className="drifting-clouds" aria-hidden="true">
      <div className="cloud cloud--1" />
      <div className="cloud cloud--2" />
      <div className="cloud cloud--3" />
    </div>
  );
}

/**
 * Subtle warm golden sparkles/motes rising lazily across the hero sky & temple.
 */
export function SunriseParticles() {
  const particles = [
    { left: "14%", top: "68%", size: 4, delay: 0, dur: 8.5 },
    { left: "26%", top: "54%", size: 3, delay: 1.4, dur: 9.2 },
    { left: "38%", top: "74%", size: 5, delay: 0.6, dur: 10.5 },
    { left: "51%", top: "60%", size: 3.5, delay: 2.1, dur: 8.8 },
    { left: "63%", top: "70%", size: 4.5, delay: 0.9, dur: 9.8 },
    { left: "76%", top: "56%", size: 3, delay: 1.7, dur: 8.2 },
    { left: "86%", top: "66%", size: 4, delay: 0.3, dur: 10.1 },
    { left: "20%", top: "38%", size: 3, delay: 2.5, dur: 9.5 },
    { left: "82%", top: "42%", size: 3.5, delay: 1.1, dur: 8.9 },
    { left: "46%", top: "34%", size: 3, delay: 3.0, dur: 10.8 },
  ];

  return (
    <div className="sunrise-particles" aria-hidden="true">
      {particles.map((p, idx) => (
        <span
          key={idx}
          className="gold-mote"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Delicate blush-pink & gold floral petals gently falling through text sections.
 */
export function FloatingPetals({ count = 10 }) {
  const presets = [
    { left: "8%", delay: 0, dur: 13, rot: 40, size: 11 },
    { left: "18%", delay: 2.2, dur: 15.5, rot: -65, size: 9 },
    { left: "31%", delay: 4.6, dur: 14, rot: 85, size: 12 },
    { left: "44%", delay: 1.1, dur: 16.5, rot: -40, size: 8 },
    { left: "58%", delay: 3.5, dur: 13.8, rot: 55, size: 11 },
    { left: "72%", delay: 0.7, dur: 15.2, rot: -80, size: 10 },
    { left: "84%", delay: 2.9, dur: 14.4, rot: 70, size: 12 },
    { left: "92%", delay: 5.1, dur: 16, rot: -50, size: 9 },
    { left: "24%", delay: 6.2, dur: 14.8, rot: 35, size: 10 },
    { left: "66%", delay: 7.0, dur: 15.6, rot: -55, size: 11 },
  ].slice(0, count);

  return (
    <div className="floating-petals" aria-hidden="true">
      {presets.map((petal, idx) => (
        <span
          key={idx}
          className="petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.72}px`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.dur}s`,
            "--petal-rot": `${petal.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}
