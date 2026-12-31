import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Realistic royal scroll cover that physically parts/unrolls directly
 * onto the live temple hero home page (no intermediate text sheet).
 */
export default function ScrollCover({ isOpen, onStartAudio, onRevealStart, onComplete, invite }) {
  const [phase, setPhase] = useState("closed"); // "closed" | "unrolling"
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleTap = () => {
    if (phase !== "closed") return;

    // Start background music immediately on user gesture
    onStartAudio?.();
    setPhase("unrolling");

    // Trigger the hero's word-by-word name animation as the scroll parts open
    timersRef.current.push(
      setTimeout(() => {
        onRevealStart?.();
      }, 360)
    );

    // Unmount overlay smoothly once the rollers reach top & bottom edges
    timersRef.current.push(
      setTimeout(() => {
        onComplete?.();
      }, 1480)
    );
  };

  const isUnrolling = phase === "unrolling";

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className={`scroll-cover scroll-cover--direct ${isUnrolling ? "is-unrolling" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Tap anywhere to unroll wedding invitation"
          onClick={handleTap}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleTap();
            }
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          {/* Top maroon velvet curtain that rolls up to reveal the live hero */}
          <motion.div
            className="scroll-curtain scroll-curtain--top"
            animate={isUnrolling ? { y: "-100%" } : { y: "0%" }}
            transition={{ duration: 1.08, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="scroll-cover__glow" aria-hidden="true" />
            <div className="scroll-cover__grain" aria-hidden="true" />
            <div className="scroll-cover__frame scroll-cover__frame--top" aria-hidden="true" />
            <motion.div
              className="scroll-cover__header"
              animate={isUnrolling ? { opacity: 0, y: -22 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="scroll-cover__invocation">{invite.invocation}</p>
              <p className="scroll-cover__eyebrow">WEDDING INVITATION</p>
              <h1 className="scroll-cover__names">
                <span>{invite.groom}</span>
                <span className="scroll-cover__amp">&amp;</span>
                <span>{invite.bride}</span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Bottom maroon velvet curtain that rolls down to reveal the live hero */}
          <motion.div
            className="scroll-curtain scroll-curtain--bottom"
            animate={isUnrolling ? { y: "100%" } : { y: "0%" }}
            transition={{ duration: 1.08, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="scroll-cover__glow" aria-hidden="true" />
            <div className="scroll-cover__grain" aria-hidden="true" />
            <div className="scroll-cover__frame scroll-cover__frame--bottom" aria-hidden="true" />
            <motion.div
              className="scroll-cover__footer"
              animate={isUnrolling ? { opacity: 0, y: 22 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="scroll-cover__date">{invite.scrollDate}</p>
              <motion.div
                className="scroll-cover__cta"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="scroll-cover__cta-line" />
                <span>TAP ANYWHERE TO UNROLL</span>
                <span className="scroll-cover__cta-line" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Physical cylindrical scroll rollers that glide apart revealing the live temple directly */}
          <div className="scroll-assembly" aria-hidden="true">
            {/* Top cylindrical roller */}
            <motion.div
              className="scroll-roller-bar scroll-roller-bar--top"
              animate={isUnrolling ? { y: "-52vh" } : { y: 0 }}
              transition={{ duration: 1.08, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="finial finial--left">
                <span className="finial-tip" />
                <span className="finial-neck" />
                <span className="finial-collar" />
              </div>
              <div className="roller-cylinder">
                <div className="roller-paper-grain" />
                <span className="roller-gold-band roller-gold-band--left" />
                <span className="roller-gold-band roller-gold-band--right" />
              </div>
              <div className="finial finial--right">
                <span className="finial-collar" />
                <span className="finial-neck" />
                <span className="finial-tip" />
              </div>
            </motion.div>

            {/* Bottom cylindrical roller */}
            <motion.div
              className="scroll-roller-bar scroll-roller-bar--bottom"
              animate={isUnrolling ? { y: "52vh" } : { y: 0 }}
              transition={{ duration: 1.08, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="finial finial--left">
                <span className="finial-tip" />
                <span className="finial-neck" />
                <span className="finial-collar" />
              </div>
              <div className="roller-cylinder roller-cylinder--bottom">
                <div className="roller-paper-grain" />
                <span className="roller-gold-band roller-gold-band--left" />
                <span className="roller-gold-band roller-gold-band--right" />
              </div>
              <div className="finial finial--right">
                <span className="finial-collar" />
                <span className="finial-neck" />
                <span className="finial-tip" />
              </div>
            </motion.div>

            {/* Crimson silk ribbon & 3D wax seal clasp (releases first on tap) */}
            <motion.div
              className="scroll-clasp"
              animate={
                isUnrolling
                  ? { scale: [1, 1.12, 0.65], opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="silk-ribbon"
                animate={isUnrolling ? { scaleX: 1.8, opacity: 0 } : { scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.32 }}
              >
                <span className="silk-ribbon__body" />
                <span className="silk-ribbon__stitch silk-ribbon__stitch--left" />
                <span className="silk-ribbon__stitch silk-ribbon__stitch--right" />
                <span className="silk-tail silk-tail--left" />
                <span className="silk-tail silk-tail--right" />
              </motion.div>

              <div className="wax-seal-3d">
                <div className="wax-seal-3d__rim" />
                <div className="wax-seal-3d__face">
                  <span>{invite.monogram || `${invite.groom[0]}&${invite.bride[0]}`}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
