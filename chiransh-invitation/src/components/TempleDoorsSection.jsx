import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Ornate gold peacock silhouette rendered symmetrically on each carved door half.
 */
function GoldPeacock({ mirror = false }) {
  return (
    <svg
      className={`door-peacock ${mirror ? "door-peacock--right" : ""}`}
      viewBox="0 0 110 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Fan tail feathers */}
      <path
        d="M52 78 C28 74 10 56 8 34 C20 32 34 40 44 54 C48 60 50 68 52 78Z"
        fill="url(#goldGrad)"
        opacity="0.72"
      />
      <path
        d="M48 76 C22 80 6 70 4 52 C18 48 34 54 46 66"
        stroke="#f3d692"
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* Feather eyes */}
      <circle cx="20" cy="44" r="3.4" fill="#5c1518" stroke="#f5d996" strokeWidth="1" />
      <circle cx="31" cy="39" r="3" fill="#5c1518" stroke="#f5d996" strokeWidth="1" />
      <circle cx="15" cy="59" r="3" fill="#5c1518" stroke="#f5d996" strokeWidth="1" />
      {/* Body & neck */}
      <path
        d="M56 84 C68 82 78 72 78 58 C78 46 72 34 75 24 C77 18 82 15 88 16 C92 17 94 21 90 25 C86 28 83 32 82 38 C81 48 86 58 84 72 C82 86 70 96 54 96 C44 96 38 92 34 88 C42 86 49 85 56 84Z"
        fill="url(#goldGrad)"
      />
      {/* Crown crest */}
      <path
        d="M78 16 L75 7 M81 15 L81 5 M84 15 L87 7"
        stroke="#f5d996"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="75" cy="6" r="1.8" fill="#f5d996" />
      <circle cx="81" cy="4" r="1.8" fill="#f5d996" />
      <circle cx="87" cy="6" r="1.8" fill="#f5d996" />
      {/* Wing detail */}
      <path
        d="M55 79 C63 72 72 64 74 52"
        stroke="#6d4316"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Legs */}
      <path d="M62 95 L60 112 M68 94 L71 112 M56 112 H65 M67 112 H76" stroke="#e4bc72" strokeWidth="1.8" strokeLinecap="round" />
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="100" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f7df9d" />
          <stop offset="0.52" stopColor="#c99645" />
          <stop offset="1" stopColor="#8c5f22" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Overhead marigold & crimson rose toran valance with dangling brass bells.
 */
function ToranValance() {
  const swags = [0, 1, 2, 3];
  return (
    <div className="doors-toran" aria-hidden="true">
      <svg viewBox="0 0 420 74" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {/* Top wooden beam trim */}
        <rect x="0" y="0" width="420" height="12" fill="#2d160e" />
        <line x1="0" y1="12" x2="420" y2="12" stroke="#d4aa63" strokeWidth="1.5" />
        {/* Mango leaf scallops */}
        {Array.from({ length: 21 }).map((_, idx) => {
          const x = idx * 20 + 10;
          return (
            <path
              key={`leaf-${idx}`}
              d={`M${x - 7} 12 Q${x} 30 ${x + 7} 12 Z`}
              fill={idx % 2 === 0 ? "#2e5d38" : "#3a6e42"}
              opacity="0.92"
            />
          );
        })}
        {/* Marigold garland swags */}
        {swags.map((i) => {
          const x1 = i * 105;
          const xm = x1 + 52.5;
          const x2 = x1 + 105;
          return (
            <g key={`swag-${i}`}>
              <path
                d={`M${x1} 14 Q${xm} 56 ${x2} 14`}
                fill="none"
                stroke="#e08e26"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d={`M${x1} 14 Q${xm} 56 ${x2} 14`}
                fill="none"
                stroke="#f5bd42"
                strokeWidth="5"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
              {/* Hanging brass bell at peak */}
              <g transform={`translate(${x2}, 18)`}>
                <line x1="0" y1="0" x2="0" y2="26" stroke="#d4aa63" strokeWidth="1.3" />
                <circle cx="0" cy="27" r="4.5" fill="#b4282b" />
                <path d="M-6 41 C-6 33 6 33 6 41 L8 45 H-8 Z" fill="#e2b764" />
                <circle cx="0" cy="46.5" r="2" fill="#b07c2f" />
              </g>
            </g>
          );
        })}
        {/* Left edge bell */}
        <g transform="translate(8, 18)">
          <line x1="0" y1="0" x2="0" y2="24" stroke="#d4aa63" strokeWidth="1.3" />
          <circle cx="0" cy="25" r="4" fill="#b4282b" />
          <path d="M-5.5 38 C-5.5 31 5.5 31 5.5 38 L7.5 42 H-7.5 Z" fill="#e2b764" />
        </g>
        {/* Crimson rose centers */}
        {[52, 157, 262, 367].map((cx) => (
          <g key={`rose-${cx}`}>
            <circle cx={cx} cy="34" r="6.5" fill="#a81f29" />
            <circle cx={cx} cy="34" r="3.4" fill="#df4a54" opacity="0.7" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Scroll-linked carved dark-wood temple double doors revealing the couple's story
 * inside a glowing archway (00:13–00:17 of reference video).
 */
export default function TempleDoorsSection({
  groom,
  bride,
  storyEyebrow,
  storyTitle,
  storyParagraphs,
}) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end end"],
  });

  // Keep doors closed cleanly on entry, then swing open smoothly on scroll
  const leftDoorX = useTransform(scrollYProgress, [0.46, 0.88], ["0%", "-96%"]);
  const rightDoorX = useTransform(scrollYProgress, [0.46, 0.88], ["0%", "96%"]);
  const leftDoorRot = useTransform(scrollYProgress, [0.46, 0.88], [0, 30]);
  const rightDoorRot = useTransform(scrollYProgress, [0.46, 0.88], [0, -30]);
  const overlayOpacity = useTransform(scrollYProgress, [0.38, 0.56], [1, 0]);
  const storyScale = useTransform(scrollYProgress, [0.48, 0.86], [0.92, 1]);
  const storyOpacity = useTransform(scrollYProgress, [0.48, 0.78], [0.25, 1]);

  const firstParagraph = storyParagraphs[0] || "";
  const dropCap = firstParagraph.charAt(0);
  const restFirst = firstParagraph.slice(1);

  return (
    <section className="doors-section" ref={trackRef} id="story">
      <div className="doors-sticky">
        <div className="doors-stage">
          {/* Warm glowing archway interior holding The Story */}
          <motion.div
            className="story-chamber"
            style={{ scale: storyScale, opacity: storyOpacity }}
          >
            <div className="story-card">
              <div className="story-card__arch" aria-hidden="true" />
              <p className="eyebrow-script story-card__eyebrow">{storyEyebrow}</p>
              <h2 className="story-card__title">{storyTitle}</h2>
              <div className="story-card__rule" aria-hidden="true">
                <span />
                <span className="story-card__diamond" />
                <span />
              </div>

              <p className="story-card__para story-card__para--lead">
                <span className="story-dropcap">{dropCap}</span>
                {restFirst}
              </p>

              {storyParagraphs.slice(1).map((para, i) => (
                <p key={i} className="story-card__para">
                  {para}
                </p>
              ))}

              <p className="story-card__signoff">
                — {groom} &amp; {bride}
              </p>
            </div>
          </motion.div>

          {/* Left carved wooden temple door */}
          <motion.div
            className="temple-door temple-door--left"
            style={{ x: leftDoorX, rotateY: leftDoorRot }}
            aria-hidden="true"
          >
            <div className="door-panel-frame">
              <div className="door-panel-upper">
                <GoldPeacock />
              </div>
              <div className="door-panel-lower">
                <div className="door-medallion" />
              </div>
              <div className="door-knocker door-knocker--left" />
              <div className="door-studs" />
            </div>
          </motion.div>

          {/* Right carved wooden temple door */}
          <motion.div
            className="temple-door temple-door--right"
            style={{ x: rightDoorX, rotateY: rightDoorRot }}
            aria-hidden="true"
          >
            <div className="door-panel-frame">
              <div className="door-panel-upper">
                <GoldPeacock mirror />
              </div>
              <div className="door-panel-lower">
                <div className="door-medallion" />
              </div>
              <div className="door-knocker door-knocker--right" />
              <div className="door-studs" />
            </div>
          </motion.div>

          {/* Engraved couple names shown across closed doors, fading as they open */}
          <motion.div
            className="doors-title-overlay"
            style={{ opacity: overlayOpacity }}
            aria-hidden="true"
          >
            <p className="doors-overlay-eyebrow">A LOVE WRITTEN IN THE STARS</p>
            <h3 className="doors-overlay-names">
              {groom} <span>&amp;</span> {bride}
            </h3>
            <p className="doors-overlay-hint">Scroll gently to open</p>
          </motion.div>

          {/* Overhead floral marigold toran valance */}
          <ToranValance />

          {/* Sandstone side arch pillars */}
          <div className="doors-pillar doors-pillar--left" aria-hidden="true" />
          <div className="doors-pillar doors-pillar--right" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
