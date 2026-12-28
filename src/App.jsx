import { useEffect, useMemo, useRef, useState } from "react";

const TARGET = new Date("2027-01-29T19:00:00+05:30").getTime();
const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/waheguru.mp3`;
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Radha+Palace+Aggarwal+Fun+City+Mall+Karkardooma+Delhi+110032";
const MANTRA_HI = [
  "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
  "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
];

// Teardrop leaf confetti, as in the reference animation
const LEAF_COLORS = ["#f4c9d6", "#e89ab4", "#b5557a", "#b8862b"];

function Leaf({ color }) {
  return (
    <svg width="16" height="20" viewBox="0 0 24 30" aria-hidden="true">
      <path
        d="M12 1 C18 9 22 15 22 20 A10 10 0 0 1 2 20 C2 15 6 9 12 1Z"
        fill={color}
      />
      <path d="M12 8 V26" stroke="#fff6f9" strokeOpacity=".5" strokeWidth="1.5" />
    </svg>
  );
}

function Flower({ size = 38, petal = "#e0a0b8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g fill={petal}>
        <circle cx="32" cy="15" r="11" />
        <circle cx="46.5" cy="25.5" r="11" />
        <circle cx="41" cy="43" r="11" />
        <circle cx="23" cy="43" r="11" />
        <circle cx="17.5" cy="25.5" r="11" />
      </g>
      <circle cx="32" cy="31" r="7" fill="#b8862b" />
    </svg>
  );
}

function Garland({ bottom = false }) {
  const items = [
    { s: 38, c: "#e0a0b8" },
    { s: 26, c: "#b5557a" },
    { s: 38, c: "#e0a0b8" },
    { s: 26, c: "#b5557a" },
    { s: 38, c: "#e0a0b8" },
  ];
  return (
    <div className={`garland${bottom ? " bottom" : ""}`} aria-hidden="true">
      {items.map((it, i) => (
        <span key={i} className="bob" style={{ animationDelay: `${(i % 3) * 0.6}s` }}>
          <Flower size={it.s} petal={it.c} />
        </span>
      ))}
    </div>
  );
}

function Shower() {
  // Created once when the seal is tapped; removed by the parent after 10s
  const bits = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: 25 + Math.random() * 50,
        duration: 4.5 + Math.random() * 3,
        delay: Math.random() * 0.9,
        size: 14 + Math.random() * 10,
        color: LEAF_COLORS[i % 4],
      })),
    []
  );
  return (
    <div className="shower" aria-hidden="true">
      {bits.map((b) => (
        <div
          key={b.id}
          className="bit"
          style={{
            left: `${b.left}%`,
            fontSize: `${b.size}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <Leaf color={b.color} />
        </div>
      ))}
    </div>
  );
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, TARGET - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: String(Math.floor(diff / 3600000) % 24).padStart(2, "0"),
    minutes: String(Math.floor(diff / 60000) % 60).padStart(2, "0"),
    seconds: String(Math.floor(diff / 1000) % 60).padStart(2, "0"),
  };
}

function Mantra() {
  return (
    <div className="ganesh-wrap">
      <img className="ganesh" src={`${import.meta.env.BASE_URL}ganesh.png`} alt="Lord Ganesha" />
      <div className="mantra">
        {MANTRA_HI.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false); // details page is revealed
  const [coverGone, setCoverGone] = useState(false);
  const [showShower, setShowShower] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const countdown = useCountdown();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  function openInvite() {
    if (opening) return;
    setOpening(true);
    setShowShower(true);
    setIsPlaying(true);
    setTimeout(() => setShowShower(false), 10000);
    setTimeout(() => {
      setCoverGone(true);
      setOpened(true);
    }, 5600);
  }

  function toggleAudio() {
    setIsPlaying((prev) => !prev);
  }

  function onKey(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvite();
    }
  }

  return (
    <div className={`page${opened ? " revealed" : ""}`}>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" loop />

      {!coverGone && (
        <div className={`cover${coverGone ? " open" : ""}`} id="cover">
          <div className="ganesh-wrap cover-top">
            <img className="ganesh" src={`${import.meta.env.BASE_URL}ganesh.png`} alt="Lord Ganesha" />
            <div className="mantra">
              {MANTRA_HI.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>
          <div className="top-note">You're invited</div>

          <Garland />

          <div
            className={`envelope${opening ? " opening" : ""}`}
            role="button"
            tabIndex={0}
            aria-label="Tap the seal to open the invitation"
            onClick={openInvite}
            onKeyDown={onKey}
          >
            <div className="letter" aria-hidden="true">
              <div className="ltitle">
                <img className="tico" src={`${import.meta.env.BASE_URL}musicians.png`} alt="" />
                <div>
                  <div className="lt">Mehndi Invitation</div>
                  <div className="ln">of Vanshika</div>
                </div>
              </div>
            </div>
            <div className="ripple" />
            <div className="ripple r2" />
            <div className="wax">
              <i>VC</i>
            </div>
          </div>

          <Garland bottom />
          <div className="bottom-note">Tap the seal to open</div>
          {showShower && <Shower />}
        </div>
      )}

      <section id="invite">
        <main className="card">
          <Mantra />

          <div className="tag reveal">Mehndi Night</div>
          <div className="name reveal">Mehndi of Vanshika</div>
          <div className="parents reveal">
            D/O <b>Smt. Renu Chugh</b>
            <br />
            &amp; <b>Late Sh. Naresh Chugh</b>
          </div>

          <div className="divider reveal" />
          <div className="sub reveal">Friday, 29th January, 2027</div>

          <div className="msg reveal">
            Henna, dhol and lots of dancing! Join us for Vanshika's mehndi night.
          </div>
          <div className="from reveal">With love from The Chugh family</div>

          <div className="cd-head reveal">
            <div className="kicker">Counting down</div>
            <div className="htitle">See you in</div>
          </div>
          <div className="countdown reveal" aria-label="Countdown to the mehndi">
            <div className="cell">
              <span>{countdown.days}</span>
              <small>Days</small>
            </div>
            <div className="cell">
              <span>{countdown.hours}</span>
              <small>Hours</small>
            </div>
            <div className="cell">
              <span>{countdown.minutes}</span>
              <small>Minutes</small>
            </div>
            <div className="cell">
              <span>{countdown.seconds}</span>
              <small>Seconds</small>
            </div>
          </div>

          <div className="when reveal">
            <div className="kicker">When &amp; Where</div>
            <div className="htitle">Events</div>
          </div>

          <article className="etile reveal">
            <div className="eicon">
              <img src={`${import.meta.env.BASE_URL}musicians.png`} alt="" className="dhol-img" />
            </div>
            <h3>Mehndi &amp; Dinner</h3>
            <div className="edate">Friday, 29 January 2027</div>
            <div className="etime">
              7:00 PM
              <br />
              D.J. Night 8:00 PM
            </div>
            <div className="evenue">
              <b className="hl">Radha Palace</b>
              <br />
              Aggarwal Fun City Mall, Karkardooma, Delhi 110032
            </div>
            <div className="emap">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Location
              </a>
            </div>
          </article>

          <div className="dress-sec reveal">
            <div className="kicker">Dress code</div>
            <div className="htitle">What to wear</div>
            <div className="dress-body">
              Shades of <b className="hl">PINK</b>, or any bright colour
            </div>
          </div>

          <div className="fam-row reveal">
            <div className="rsvp-left">
              <div className="rsvp">
                RSVP:
                <br />
                <br />
                <b>Narender Chugh &amp; Swati Chugh</b>
              </div>
              <div className="phones">
                <a href="tel:9212709240">9212709240</a> &middot;{" "}
                <a href="tel:9599588195">9599588195</a> &middot;{" "}
                <a href="tel:9910961671">9910961671</a>
              </div>
            </div>
            <div className="families">
              <strong>Chugh Family</strong>
              <br />
              <strong>Taluja Family</strong>
              <br />
              <strong>Dua Family</strong>
            </div>
          </div>

          <div className="special reveal">
            Special invite from: <b className="hl">Didaa ki Yashvee</b>
          </div>
        </main>
      </section>

      <button
        type="button"
        className="music-btn"
        onClick={toggleAudio}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
      >
        {isPlaying ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </div>
  );
}
