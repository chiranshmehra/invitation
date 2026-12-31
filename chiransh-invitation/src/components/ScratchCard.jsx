import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Crisp native pointing hand icon styled with a soft warm shadow
 * for the zig-zag scratch hint.
 */
function PointingHand() {
  return (
    <span className="scratch-hand-emoji" role="img" aria-hidden="true">
      👆
    </span>
  );
}

/**
 * Interactive metallic gold scratch-off foil covering the full arched Ganesh Ji
 * invitation card. Works smoothly with both mouse drag and mobile touch.
 */
export default function ScratchCard({ children, onReveal }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const rect = wrap.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Rich brushed antique-gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#a8742e");
    grad.addColorStop(0.22, "#e8c474");
    grad.addColorStop(0.45, "#f7e2a8");
    grad.addColorStop(0.68, "#c7913d");
    grad.addColorStop(0.88, "#ebd08b");
    grad.addColorStop(1, "#9b6a28");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic diagonal sheen streaks
    for (let i = -height; i < width + height; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height * 0.55, height);
      ctx.strokeStyle = i % 28 === 0 ? "rgba(255, 250, 230, 0.14)" : "rgba(110, 68, 18, 0.08)";
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Fine shimmer speckles for tactile gold-foil realism
    for (let s = 0; s < 420; s++) {
      const sx = (s * 73.13) % width;
      const sy = (s * 139.71) % height;
      const r = (s % 3) * 0.45 + 0.5;
      ctx.fillStyle = s % 2 === 0 ? "rgba(255,252,238,0.34)" : "rgba(118,76,20,0.22)";
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Delicate inner embossed border matching the arch
    ctx.strokeStyle = "rgba(92, 21, 24, 0.34)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    // Centered embossed maroon typography prompt — clean "Scratch to Reveal" only
    const cx = width / 2;
    const cy = height / 2;

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#4b1014";
    ctx.font = '600 24px "Playfair Display", Georgia, serif';
    ctx.fillText("Scratch to Reveal", cx, cy - 12);
  };

  useEffect(() => {
    paintFoil();
    const ro = new ResizeObserver(() => {
      if (!revealed) paintFoil();
    });
    if (wrapRef.current) ro.observe(wrapRef.current);

    // Start the 2-cycle hand animation only once the guest scrolls onto the scratch card
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHintVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (wrapRef.current) io.observe(wrapRef.current);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    onReveal?.();
  };

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchAt = (pt) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";

    const radius = 38;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = radius * 1.9;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = pt;
    strokeCountRef.current += 1;

    // Sample cleared alpha periodically for instant performance
    if (strokeCountRef.current % 10 === 0) {
      const { width, height } = canvas;
      const sample = ctx.getImageData(0, 0, width, height).data;
      let cleared = 0;
      let total = 0;
      const stride = 64; // check every 16th pixel
      for (let i = 3; i < sample.length; i += stride) {
        total += 1;
        if (sample[i] < 128) cleared += 1;
      }
      if (total > 0 && cleared / total >= 0.42) {
        triggerReveal();
      }
    }
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    isDrawingRef.current = true;
    setHasStarted(true);
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scratchAt(getPoint(e));
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(getPoint(e));
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <div className="scratch-wrap" ref={wrapRef}>
      {children}

      <div
        className={`scratch-overlay ${revealed ? "is-revealed" : ""}`}
        aria-hidden={revealed}
      >
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
        {!revealed && !hasStarted && hintVisible && (
          <motion.div
            className="scratch-hand-hint"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{
              x: [-54, 54, -46, 50, -54],
              y: [-20, -4, 14, 28, -20],
              rotate: [-10, 6, -8, 8, -10],
            }}
            transition={{
              duration: 4.2,
              repeat: 1,
              repeatDelay: 0.5,
              ease: "easeInOut",
            }}
            onAnimationComplete={() => setHasStarted(true)}
          >
            <PointingHand />
          </motion.div>
        )}

        {!revealed && (
          <button
            type="button"
            className="scratch-skip-btn"
            onClick={triggerReveal}
          >
            Tap to reveal
          </button>
        )}
      </div>
    </div>
  );
}
