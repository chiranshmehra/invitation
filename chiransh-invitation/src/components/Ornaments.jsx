import React from "react";

/**
 * Top pink stylized lotus flower flanked by fine horizontal gold lines
 * (seen above the Mandap section at 00:16 and Story card at 00:21).
 */
export function LotusDivider({ showLines = true, className = "" }) {
  return (
    <div className={`lotus-divider ${className}`} aria-hidden="true">
      {showLines && <span className="lotus-line" />}
      <svg
        className="lotus-icon"
        viewBox="0 0 80 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer petals */}
        <path
          d="M40 42C24 42 10 35 6 24C14 23 23 26 30 33C33 36 37 39 40 42Z"
          fill="#f29cb5"
          opacity="0.88"
        />
        <path
          d="M40 42C56 42 70 35 74 24C66 23 57 26 50 33C47 36 43 39 40 42Z"
          fill="#f29cb5"
          opacity="0.88"
        />
        {/* Mid petals */}
        <path
          d="M40 40C27 36 18 24 18 12C26 14 33 21 37 31C38.5 34.5 39.5 37.5 40 40Z"
          fill="#ea7fa0"
          opacity="0.92"
        />
        <path
          d="M40 40C53 36 62 24 62 12C54 14 47 21 43 31C41.5 34.5 40.5 37.5 40 40Z"
          fill="#ea7fa0"
          opacity="0.92"
        />
        {/* Center petal */}
        <path
          d="M40 4C33 13 30 24 34 34C36 38 38.5 40.5 40 41.5C41.5 40.5 44 38 46 34C50 24 47 13 40 4Z"
          fill="#e2628b"
        />
        {/* Center highlight */}
        <path
          d="M40 10C37 17 36 25 38.2 33C39 36 39.6 38 40 39C40.4 38 41 36 41.8 33C44 25 43 17 40 10Z"
          fill="#f8bfd0"
          opacity="0.65"
        />
        {/* Base arc */}
        <path
          d="M28 43.5C34 45.5 46 45.5 52 43.5"
          stroke="#c99a5b"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      {showLines && <span className="lotus-line" />}
    </div>
  );
}

/**
 * Radiating gold/bronze sunburst line-art divider
 * (seen beneath the Story card at 00:22 and beneath RSVP at 00:26).
 */
export function SunburstDivider({ className = "" }) {
  const rays = [
    -75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75,
  ];
  return (
    <div className={`sunburst-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 66" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="16" y1="12" x2="244" y2="12" stroke="#c99a5b" strokeWidth="1" opacity="0.55" />
        <g transform="translate(130, 12)">
          {rays.map((deg) => {
            const rad = ((deg + 90) * Math.PI) / 180;
            const isMajor = Math.abs(deg) % 30 === 0;
            const len = isMajor ? 46 : 30;
            const x2 = Math.cos(rad) * len;
            const y2 = Math.sin(rad) * len;
            return (
              <line
                key={deg}
                x1={0}
                y1={0}
                x2={x2}
                y2={y2}
                stroke="#b8894c"
                strokeWidth={isMajor ? 1.25 : 0.85}
                strokeLinecap="round"
                opacity={isMajor ? 0.82 : 0.55}
              />
            );
          })}
          <circle cx="0" cy="0" r="3.5" fill="#c99a5b" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Subtle gold mandala-edge ornamental curves on left/right margins
 * (seen framing the Family Blessings section at 00:07–00:09).
 */
export function MandalaEdgeAccent({ side = "left" }) {
  return (
    <svg
      className={`mandala-edge mandala-edge--${side}`}
      viewBox="0 0 180 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="0" cy="170" r="150" stroke="#c99a5b" strokeWidth="0.9" opacity="0.28" />
      <circle cx="0" cy="170" r="118" stroke="#c99a5b" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.25" />
      <circle cx="0" cy="170" r="82" stroke="#c99a5b" strokeWidth="0.9" opacity="0.25" />
      {[-60, -30, 0, 30, 60].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = Math.cos(rad) * 118;
        const cy = 170 + Math.sin(rad) * 118;
        return (
          <circle
            key={angle}
            cx={cx}
            cy={cy}
            r="6"
            stroke="#c99a5b"
            strokeWidth="0.9"
            opacity="0.3"
          />
        );
      })}
      <path
        d="M0 30 Q68 90 120 170 Q68 250 0 310"
        stroke="#c99a5b"
        strokeWidth="1"
        opacity="0.28"
      />
    </svg>
  );
}

/**
 * Tiny animated flock of birds drifting across the sunrise sky in the Hero section
 * (seen at 00:00–00:02).
 */
export function FlyingBirds() {
  const birds = [
    { top: "24%", left: "66%", size: 16, delay: 0, dur: 11 },
    { top: "27%", left: "70%", size: 13, delay: 0.4, dur: 12.2 },
    { top: "21%", left: "73%", size: 12, delay: 0.9, dur: 10.6 },
    { top: "30%", left: "63%", size: 11, delay: 1.2, dur: 13 },
    { top: "25%", left: "76%", size: 10, delay: 0.2, dur: 11.4 },
    { top: "19%", left: "69%", size: 9, delay: 1.6, dur: 12.8 },
    { top: "33%", left: "72%", size: 10, delay: 0.7, dur: 10.8 },
  ];

  return (
    <div className="flying-birds" aria-hidden="true">
      {birds.map((bird, idx) => (
        <svg
          key={idx}
          className="bird-svg"
          style={{
            top: bird.top,
            left: bird.left,
            width: `${bird.size}px`,
            height: `${bird.size * 0.55}px`,
            animationDelay: `${bird.delay}s`,
            animationDuration: `${bird.dur}s`,
          }}
          viewBox="0 0 28 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 10 C6 2, 11 2, 14 8 C17 2, 22 2, 27 10"
            stroke="#3a322d"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Reusable scalloped royal event medallion card frame (3x2 grid at 00:13–00:15).
 */
export function EventMedallionCard({ event, children }) {
  return (
    <div className="medallion-card">
      <svg
        className="medallion-border"
        viewBox="0 0 240 270"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M120 8 C142 8 156 24 176 24 C204 24 222 42 222 70 C222 92 232 112 232 135 C232 158 222 178 222 200 C222 228 204 246 176 246 C156 246 142 262 120 262 C98 262 84 246 64 246 C36 246 18 228 18 200 C18 178 8 158 8 135 C8 112 18 92 18 70 C18 42 36 24 64 24 C84 24 98 8 120 8 Z"
          fill="#fffaf1"
          fillOpacity="0.94"
          stroke="#c99a5b"
          strokeWidth="1.6"
        />
        <path
          d="M120 15 C140 15 154 30 172 30 C197 30 214 46 214 72 C214 93 224 113 224 135 C224 157 214 177 214 198 C214 224 197 240 172 240 C154 240 140 255 120 255 C100 255 86 240 68 240 C43 240 26 224 26 198 C26 177 16 157 16 135 C16 113 26 93 26 72 C26 46 43 30 68 30 C86 30 100 15 120 15 Z"
          fill="none"
          stroke="#d8b581"
          strokeWidth="0.85"
          opacity="0.7"
        />
        <circle cx="120" cy="8" r="2.5" fill="#c99a5b" />
        <circle cx="120" cy="262" r="2.5" fill="#c99a5b" />
      </svg>
      <div className="medallion-content">
        <h3 className="event-name">{event.name}</h3>
        <span className="event-rule" />
        <p className="event-detail">{event.date}</p>
        <p className="event-detail">{event.location}</p>
        <p className="event-time">{event.time}</p>
        {children}
      </div>
    </div>
  );
}
