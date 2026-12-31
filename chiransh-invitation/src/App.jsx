import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import {
  Calendar,
  MapPin,
  Sparkles,
  Copy,
  Check,
  Volume2,
  VolumeX,
  ChevronDown,
} from "lucide-react";
import { invite } from "./content";
import {
  SunburstDivider,
  FlyingBirds,
} from "./components/Ornaments";
import {
  ScrollProgressBar,
  DriftingClouds,
  SunriseParticles,
  FloatingPetals,
} from "./components/Atmosphere";
import ScrollCover from "./components/ScrollCover";
import TempleDoorsSection from "./components/TempleDoorsSection";
import CelebrationsSection from "./components/CelebrationsSection";
import ScratchCard from "./components/ScratchCard";

function useCountdown(targetIso) {
  const getTimeLeft = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return timeLeft;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [isUnrolled, setIsUnrolled] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef(null);
  const heroRef = useRef(null);
  const timeLeft = useCountdown(invite.weddingDate);

  // Smooth scrolling via Lenis once the scroll cover is unrolled
  useEffect(() => {
    if (!isUnrolled) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isUnrolled]);

  // Preload audio immediately on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 1;
      audioRef.current.load();
    }
  }, []);

  // Lock body scroll while closed cover is showing
  useEffect(() => {
    document.body.style.overflow = isUnrolled ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isUnrolled]);

  // True 3-layer 3D parallax for Hero Panorama (zoomed mandir pushed lower, clear of names)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const skyScale = useTransform(heroScroll, [0, 1], [1.14, 1.22]);
  const titleY = useTransform(heroScroll, [0, 1], [0, -64]);
  const titleOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);
  const templeY = useTransform(heroScroll, [0, 1], [0, 34]);
  const templeScale = useTransform(heroScroll, [0, 1], [1.14, 1.22]);

  const handleStartAudio = () => {
    const el = audioRef.current;
    if (el) {
      el.muted = false;
      el.volume = 1;
      el.play()
        .then(() => setIsMuted(false))
        .catch(() => {
          setIsMuted(true);
        });
    }
  };

  const handleUnrollComplete = () => {
    setIsUnrolled(true);
  };

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused || el.muted) {
      el.muted = false;
      el.volume = 1;
      el.play().then(() => setIsMuted(false)).catch(() => {});
    } else {
      el.pause();
      setIsMuted(true);
    }
  };

  const handleCopyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(invite.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = invite.hashtag;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="invitation-shell">
      {/* Shared soundtrack element extracted from reference video */}
      <audio ref={audioRef} src={invite.audio} loop preload="auto" playsInline />

      {/* 00:00–00:01 — Realistic Tap-to-Unroll Royal Scroll Cover */}
      <ScrollCover
        isOpen={isUnrolled}
        onStartAudio={handleStartAudio}
        onRevealStart={() => setHeroRevealed(true)}
        onComplete={handleUnrollComplete}
        invite={invite}
      />

      {/* Gold hairline scroll progress indicator */}
      {isUnrolled && <ScrollProgressBar />}

      {/* Floating mute/unmute audio control */}
      {isUnrolled && (
        <button
          type="button"
          className="audio-fab"
          onClick={toggleAudio}
          aria-label={isMuted ? "Play wedding music" : "Mute wedding music"}
          title={isMuted ? "Play music" : "Mute music"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      )}

      {/* Main Mobile-First Royal Scroll Container */}
      <main className="scroll-stage">
        {/* 00:01–00:04 — Seamless Temple Hero Panorama (3-Layer 3D Parallax) */}
        <section className="hero-section" ref={heroRef} id="hero">
          <motion.img
            src={invite.images.heroPanorama}
            alt="Golden sunlit sandstone temple at sunrise"
            className="hero-layer hero-layer--bg"
            style={{ scale: skyScale }}
          />
          <DriftingClouds />
          <FlyingBirds />

          {/* Couple names emerging slowly in diagonal sequence from behind the temple spire */}
          <motion.div
            className="hero-title-layer"
            style={{ y: titleY, opacity: titleOpacity }}
          >
            <div className="hero-title-diagonal">
              <motion.h1
                className="hero-name hero-name--groom"
                initial={{ opacity: 0, y: 130, scale: 0.94 }}
                animate={
                  heroRevealed
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 130, scale: 0.94 }
                }
                transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.groom}
              </motion.h1>
              <motion.span
                className="hero-weds"
                initial={{ opacity: 0, y: 100, scale: 0.92 }}
                animate={
                  heroRevealed
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 100, scale: 0.92 }
                }
                transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                weds
              </motion.span>
              <motion.h1
                className="hero-name hero-name--bride"
                initial={{ opacity: 0, y: 130, scale: 0.94 }}
                animate={
                  heroRevealed
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 130, scale: 0.94 }
                }
                transition={{ duration: 1.5, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.bride}
              </motion.h1>
            </div>
          </motion.div>

          {/* Transparent-sky temple foreground cutout for true depth */}
          <motion.img
            src={invite.images.heroTempleCutout}
            alt=""
            aria-hidden="true"
            className="hero-layer hero-layer--cutout"
            style={{ y: templeY, scale: templeScale }}
          />

          <SunriseParticles />

          <div className="hero-bottom-fade" aria-hidden="true" />

          <motion.a
            href="#invocation"
            className="hero-scroll-cue"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>SCROLL DOWN</span>
            <ChevronDown size={16} />
          </motion.a>
        </section>

        {/* 00:04–00:06 — Sacred Invocation & Formal Family Invite (Full Scratch-Off Reveal) */}
        <section className="invocation-section" id="invocation">
          <FloatingPetals count={10} />
          <motion.div
            className="ornate-invite-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScratchCard invocation={invite.invocation}>
              <div className="ornate-invite-card__inner">
              <motion.p
                className="sanskrit-header"
                initial={{ opacity: 0, y: -18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.invocation}
              </motion.p>

              <motion.div
                className="ganesha-wrap"
                initial={{ opacity: 0, scale: 0.82 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ganesha-halo" aria-hidden="true" />
                <img
                  src={invite.images.ganesha}
                  alt="Lord Ganesha blessing illustration"
                  className="ganesha-img"
                />
              </motion.div>

              <motion.p
                className="sanskrit-shloka"
                initial={{ opacity: 0, x: 46 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.78, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.shlokaLine1}
                <br />
                {invite.shlokaLine2}
              </motion.p>

              <motion.div
                className="thin-gold-rule"
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.p
                className="invite-parents-lead"
                initial={{ opacity: 0, x: -46 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.78, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.groomParentsLead}
              </motion.p>
              <motion.p
                className="invite-body-copy"
                initial={{ opacity: 0, x: 46 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.78, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                {invite.inviteIntro}
              </motion.p>

              <div className="invite-couple-block">
                <motion.h2
                  className="invite-couple-name"
                  initial={{ opacity: 0, x: -56 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                >
                  {invite.groomFull || invite.groom}
                </motion.h2>
                <motion.p
                  className="invite-lineage"
                  initial={{ opacity: 0, x: 46 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                >
                  {invite.groomLine}
                </motion.p>
                <motion.span
                  className="invite-with-script"
                  initial={{ opacity: 0, scale: 0.65 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
                >
                  with
                </motion.span>
                <motion.h2
                  className="invite-couple-name"
                  initial={{ opacity: 0, x: 56 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {invite.brideFull || invite.bride}
                </motion.h2>
                <motion.p
                  className="invite-lineage"
                  initial={{ opacity: 0, x: -46 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
                >
                  {invite.brideLine}
                </motion.p>
              </div>
            </div>
            </ScratchCard>
          </motion.div>
        </section>

        {/* 00:06–00:10 — Symmetrical Peacock Garden Arch Divider */}
        <section className="peacock-section" aria-hidden="true">
          <div className="peacock-media">
            <img src={invite.images.peacockBridge} alt="" loading="lazy" />
            <div className="peacock-fade-top" />
            <div className="peacock-fade-bottom" />
          </div>
          <SunburstDivider className="peacock-sunburst" />
        </section>

        {/* 00:10–00:11 — Elders' Blessings */}
        <motion.section
          className="elders-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="elders-eyebrow">{invite.eldersEyebrow}</p>
          <h2 className="elders-title">{invite.eldersTitle}</h2>
          <div className="elders-list">
            {invite.eldersNames.map((line, i) => (
              <p key={i} className="elders-name">
                {line}
              </p>
            ))}
          </div>
        </motion.section>

        {/* 00:11–00:13 — Countdown & "Good to know" */}
        <section className="countdown-gtk-section" id="details">
          <motion.div
            className="countdown-block"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="eyebrow-script">{invite.countdownEyebrow}</p>
            <h2 className="section-heading">{invite.countdownTitle}</h2>
            <p className="countdown-sub">{invite.countdownSubtitle}</p>

            <div className="timer-grid">
              {[
                { label: "DAYS", value: timeLeft.days },
                { label: "HOURS", value: timeLeft.hours },
                { label: "MINUTES", value: timeLeft.minutes },
                { label: "SECONDS", value: timeLeft.seconds },
              ].map((item) => (
                <div key={item.label} className="timer-box">
                  <span className="timer-value">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="timer-label">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="gtk-block"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <h3 className="gtk-heading">{invite.goodToKnowTitle}</h3>
            <div className="gtk-grid">
              <div className="gtk-item">
                <div className="gtk-icon">
                  <Calendar size={18} />
                </div>
                <p className="gtk-label">{invite.goodToKnow.whenLabel}</p>
                <p className="gtk-value">{invite.goodToKnow.whenValue}</p>
                <p className="gtk-sub">{invite.goodToKnow.whenSub}</p>
              </div>

              <div className="gtk-item">
                <div className="gtk-icon">
                  <Sparkles size={18} />
                </div>
                <p className="gtk-label">{invite.goodToKnow.dressLabel}</p>
                <p className="gtk-value">{invite.goodToKnow.dressValue}</p>
                <p className="gtk-sub">{invite.goodToKnow.dressSub}</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 00:13–00:17 — Carved Wooden Temple Doors Reveal (The Story) */}
        <TempleDoorsSection
          groom={invite.groom}
          bride={invite.bride}
          storyEyebrow={invite.storyEyebrow}
          storyTitle={invite.storyTitle}
          storyParagraphs={invite.storyParagraphs}
        />

        {/* 00:18–00:30 — 4 Full-Width Illustrated Event Posters with Maroon Cards */}
        <CelebrationsSection
          eyebrow={invite.celebrationsEyebrow}
          title={invite.celebrationsTitle}
          subtitle={invite.celebrationsSubtitle}
          events={invite.events}
        />

        {/* 00:38–00:40 — Wedding Hashtag Wax Seal & Thank You Footer */}
        <footer className="thankyou-footer">
          <SunburstDivider className="footer-sunburst" />

          <motion.div
            className="hashtag-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Circular gold Ganesha wax-seal medallion */}
            <div className="footer-seal" aria-hidden="true">
              <div className="footer-seal__inner">
                <img src={invite.images.ganesha} alt="" />
              </div>
            </div>

            <p className="hashtag-label">{invite.hashtagLabel}</p>
            <p className="hashtag-value">{invite.hashtag}</p>

            <button
              type="button"
              className="copy-hashtag-btn"
              onClick={handleCopyHashtag}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "COPIED!" : "COPY HASHTAG"}</span>
            </button>
          </motion.div>

          <div className="thankyou-block">
            <p className="eyebrow-script">{invite.thankYouEyebrow}</p>
            <h2 className="thankyou-title">{invite.thankYouTitle}</h2>
            <p className="thankyou-sub">{invite.thankYouSubtitle}</p>
            <p className="thankyou-monogram">
              {invite.groom} &amp; {invite.bride}
            </p>
          </div>

          <SunburstDivider className="footer-sunburst-bottom" />
        </footer>
      </main>
    </div>
  );
}
