import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
} from "framer-motion";
import {
  Cpu, Eye, Shield, Zap, Activity, Radio, Lock, Globe,
  ArrowRight, Hexagon, Wifi, BarChart2, Layers,
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  violet:       "#b94fff",
  violetBright: "#d06bff",
  violetDeep:   "#7b2fd4",
  magenta:      "#ff3df5",
  magentaDim:   "#cc00d4",
  dark:         "#06040d",
  darkMid:      "#0b0718",
  darkPanel:    "#100c1e",
  glass:        "rgba(185,79,255,0.05)",
  border:       "rgba(185,79,255,0.18)",
};

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Bebas+Neue&family=Rajdhani:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #06040d; color: #fff; overflow-x: hidden; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #06040d; }
  ::-webkit-scrollbar-thumb { background: rgba(185,79,255,0.5); border-radius: 2px; }
  ::selection { background: rgba(185,79,255,0.25); color: #d06bff; }

  /* ── Fonts ── */
  .font-mono   { font-family: 'Share Tech Mono', monospace; }
  .font-display{ font-family: 'Rajdhani', sans-serif; }
  .font-hero   { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.02em; }

  /* ── Scanline CRT overlay ── */
  .scanlines::before {
    content: '';
    position: fixed; inset: 0; z-index: 9999; pointer-events: none;
    background: repeating-linear-gradient(
      0deg, transparent, transparent 2px,
      rgba(185,79,255,0.010) 2px, rgba(185,79,255,0.010) 4px
    );
  }

  /* ── Glow helpers ── */
  .glow-violet { text-shadow: 0 0 24px rgba(185,79,255,0.8), 0 0 60px rgba(185,79,255,0.35); }
  .glow-magenta{ text-shadow: 0 0 20px rgba(255,61,245,0.7), 0 0 50px rgba(255,61,245,0.3); }

  /* ── Clip paths ── */
  .clip-btn { clip-path: polygon(12px 0%,100% 0%,100% calc(100% - 12px),calc(100% - 12px) 100%,0% 100%,0% 12px); }
  .clip-cta { clip-path: polygon(0 0,calc(100% - 28px) 0,100% 28px,100% 100%,28px 100%,0 calc(100% - 28px)); }
  .clip-hex { clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%); }
  .clip-card{ clip-path: polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,18px 100%,0 calc(100% - 18px)); }

  /* ════════════════════════════════════════
     SURFACE TEXTURES
  ════════════════════════════════════════ */

  /* MATTE — deep velvet charcoal, no reflection */
  .cyber-matte {
    background: linear-gradient(
      148deg,
      rgba(13,8,24,0.98) 0%,
      rgba(8,5,18,0.99) 55%,
      rgba(18,12,32,0.96) 100%
    );
    box-shadow:
      inset 0 1px 0 rgba(185,79,255,0.06),
      inset 0 -1px 0 rgba(0,0,0,0.85),
      0 6px 32px rgba(0,0,0,0.75);
    border: 1px solid rgba(185,79,255,0.14);
  }

  /* GLOSSY — glassmorphism with specular highlights */
  .cyber-gloss {
    background:
      linear-gradient(
        138deg,
        rgba(255,255,255,0.14) 0%,
        rgba(185,79,255,0.08) 16%,
        rgba(0,0,0,0.0) 38%,
        rgba(185,79,255,0.05) 68%,
        rgba(108,43,217,0.14) 100%
      ),
      rgba(14,8,26,0.90);
    backdrop-filter: blur(22px) saturate(190%);
    -webkit-backdrop-filter: blur(22px) saturate(190%);
    border: 1px solid rgba(255,255,255,0.20);
    border-bottom-color: rgba(185,79,255,0.40);
    border-right-color: rgba(185,79,255,0.25);
    box-shadow:
      0 0 0 1px rgba(185,79,255,0.09),
      inset 0 1px 0 rgba(255,255,255,0.14),
      0 12px 48px rgba(0,0,0,0.65);
  }

  /* SHINY — animated metallic sheen sweep (applied on top of gloss) */
  .cyber-shine {
    position: relative;
    overflow: hidden;
  }
  .cyber-shine::after {
    content: '';
    position: absolute;
    top: 0; left: -130%;
    width: 55%; height: 100%;
    background: linear-gradient(
      108deg,
      transparent 30%,
      rgba(255,255,255,0.10) 50%,
      rgba(185,79,255,0.14) 56%,
      transparent 72%
    );
    transform: skewX(-16deg);
    animation: shine-sweep 5s ease-in-out infinite;
    pointer-events: none;
  }
  @keyframes shine-sweep {
    0%   { left: -130%; opacity: 0; }
    12%  { opacity: 1; }
    58%  { left: 130%; opacity: 1; }
    59%  { opacity: 0; }
    100% { left: 130%; opacity: 0; }
  }

  /* ── Violet ambient orb pulse ── */
  @keyframes orb-pulse {
    0%, 100% { opacity: 0.60; transform: scale(1); }
    50%       { opacity: 0.90; transform: scale(1.06); }
  }
  .orb-pulse { animation: orb-pulse 4.2s ease-in-out infinite; }

  @keyframes orb-pulse-2 {
    0%, 100% { opacity: 0.45; transform: scale(1); }
    50%       { opacity: 0.70; transform: scale(1.04); }
  }
  .orb-pulse-2 { animation: orb-pulse-2 5.8s ease-in-out infinite 1.2s; }

  /* ── Float animation (hero image) ── */
  @keyframes float-img {
    0%,100% { transform: translateY(0px);   }
    50%      { transform: translateY(-14px); }
  }
  .float-anim { animation: float-img 5.5s ease-in-out infinite; }

  /* ── Ping rings ── */
  @keyframes ping-slow {
    0%   { transform: scale(1);   opacity: 0.6; }
    80%  { transform: scale(2.4); opacity: 0;   }
    100% { transform: scale(2.4); opacity: 0;   }
  }
  .ping-slow { animation: ping-slow 2.8s cubic-bezier(0,0,0.2,1) infinite; }

  /* ── Bracket corners ── */
  .bracket-tl { position:absolute; top:0;    left:0;  width:28px; height:28px; border-top:2px solid rgba(185,79,255,0.9); border-left:2px solid rgba(185,79,255,0.9); }
  .bracket-tr { position:absolute; top:0;    right:0; width:28px; height:28px; border-top:2px solid rgba(185,79,255,0.9); border-right:2px solid rgba(185,79,255,0.9); }
  .bracket-bl { position:absolute; bottom:0; left:0;  width:28px; height:28px; border-bottom:2px solid rgba(185,79,255,0.9); border-left:2px solid rgba(185,79,255,0.9); }
  .bracket-br { position:absolute; bottom:0; right:0; width:28px; height:28px; border-bottom:2px solid rgba(185,79,255,0.9); border-right:2px solid rgba(185,79,255,0.9); }

  /* ════════════════════════════════════════
     LAYOUT
  ════════════════════════════════════════ */

  /* Hero split */
  .hero-split {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 7rem 2rem 4rem;
  }
  @media (min-width: 960px) {
    .hero-split {
      flex-direction: row;
      align-items: center;
      gap: 4rem;
      padding: 9rem 4rem 5rem;
    }
    .hero-left  { flex: 1 1 0%; }
    .hero-right { flex: 0 0 46%; max-width: 46%; }
  }
  .hero-left  { width: 100%; }
  .hero-right { width: 100%; }

  /* Hero image wrapper — tall portrait */
  .hero-image-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    max-height: 640px;
    border-radius: 3px;
    overflow: hidden;
  }

  /* Features 3-col grid */
  .features-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  @media (min-width: 640px) {
    .features-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1024px) {
    .features-grid { grid-template-columns: repeat(3, 1fr); }
  }

  /* CTA grid */
  .cta-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
    align-items: stretch;
  }
  @media (min-width: 1024px) {
    .cta-grid { grid-template-columns: 2fr 1fr; }
  }

  /* Nav responsive */
  .nav-links { display: none; }
  @media (min-width: 768px) { .nav-links { display: flex; } }

  /* Data sidebar */
  .data-stream { display: none; }
  @media (min-width: 900px) { .data-stream { display: flex !important; } }
`;

// ─── MOTION VARIANTS ─────────────────────────────────────────────────────────
const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] } },
};
const fadeUpStagger = (delay = 0) => ({
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1], delay } },
});
const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

// ─── SECTION WRAPPER (scroll-triggered fade+slide) ───────────────────────────
function ScrollSection({ children, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUp}
      style={{ position: "relative", ...style }}
    >
      {children}
    </motion.section>
  );
}

// ─── SCAN BEAM ───────────────────────────────────────────────────────────────
function ScanBeam() {
  return (
    <div style={{ pointerEvents: "none", position: "fixed", inset: 0, zIndex: 50, overflow: "hidden" }} className="scanlines">
      <motion.div
        style={{
          position: "absolute", left: 0, right: 0, height: 1,
          background: "linear-gradient(90deg,transparent,rgba(185,79,255,0.35),transparent)",
          boxShadow: "0 0 18px rgba(185,79,255,0.4)",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

// ─── DATA STREAM SIDEBAR ──────────────────────────────────────────────────────
function DataStream({ side = "left" }) {
  const items = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div
      className="data-stream"
      style={{
        position: "absolute", top: 0, bottom: 0, [side]: 0,
        width: 22, padding: "8px 3px",
        flexDirection: "column", gap: "0.1rem", overflow: "hidden",
        borderRight: side === "left" ? "1px solid rgba(185,79,255,0.07)" : "none",
        borderLeft:  side === "right"? "1px solid rgba(185,79,255,0.07)" : "none",
        zIndex: 1,
      }}>
      {items.map((i) => (
        <motion.span key={i} className="font-mono"
          style={{ fontSize: 7, lineHeight: 1, color: `rgba(185,79,255,0.35)` }}
          animate={{ opacity: [0.06, 0.6, 0.06] }}
          transition={{ duration: 1.6 + i * 0.07, repeat: Infinity, delay: i * 0.09 }}>
          {Math.round(Math.random())}
        </motion.span>
      ))}
    </div>
  );
}

// ─── HEX GRID BG ─────────────────────────────────────────────────────────────
function HexGrid({ id = "hx", opacity = 0.035 }) {
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity }}
      xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 58,17 58,35 30,50 2,35 2,17" fill="none" stroke={C.violet} strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["INTERFACE", "AUGMENTS", "NEURAL NET", "PROTOCOL"];

function NavLink({ children }) {
  const [hover, setHover] = useState(false);
  return (
    <span
      className="font-mono"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontSize: 10, letterSpacing: "0.22em", cursor: "pointer",
        color: hover ? C.violetBright : "rgba(255,255,255,0.45)",
        textShadow: hover ? `0 0 12px rgba(185,79,255,0.6)` : "none",
        transition: "all 0.2s ease",
      }}>
      {children}
    </span>
  );
}

function Nav({ scrollY }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const unsub = scrollY.on("change", v => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 40,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 2rem", height: 58,
        background: scrolled
          ? "rgba(6,4,13,0.88)"
          : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(185,79,255,0.14)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div className="clip-hex" style={{
          width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center",
          border: `1px solid ${C.violet}`, boxShadow: `0 0 12px rgba(185,79,255,0.5)`,
        }}>
          <Hexagon size={10} color={C.violet} />
        </div>
        <span className="font-mono" style={{ fontSize: 12, letterSpacing: "0.3em", color: "#fff" }}>
          CYBORGX
        </span>
      </div>

      {/* Center links */}
      <div className="nav-links" style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {NAV_LINKS.map(l => <NavLink key={l}>{l}</NavLink>)}
      </div>

      {/* CTA */}
      <PrimaryButton small>CONNECT</PrimaryButton>
    </motion.nav>
  );
}

// ─── BUTTONS ─────────────────────────────────────────────────────────────────
function PrimaryButton({ children, small = false, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.button
      className="clip-btn cyber-gloss cyber-shine"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      style={{
        display: "inline-flex", alignItems: "center", gap: "0.5rem",
        padding: small ? "0.45rem 1.1rem" : "0.85rem 2rem",
        fontSize: small ? 9 : 11,
        fontFamily: "'Share Tech Mono', monospace",
        letterSpacing: "0.2em",
        color: hover ? "#fff" : C.violetBright,
        cursor: "pointer", border: "none",
        boxShadow: hover
          ? `0 0 28px rgba(185,79,255,0.5), inset 0 0 20px rgba(185,79,255,0.1)`
          : `0 0 12px rgba(185,79,255,0.2)`,
        transition: "all 0.25s ease",
      }}>
      {children}
    </motion.button>
  );
}

function GhostButton({ children, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      style={{
        display: "inline-flex", alignItems: "center", gap: "0.5rem",
        padding: "0.85rem 2rem",
        fontSize: 11, fontFamily: "'Share Tech Mono', monospace",
        letterSpacing: "0.2em",
        color: hover ? "#fff" : "rgba(255,255,255,0.45)",
        background: "transparent",
        border: `1px solid ${hover ? "rgba(185,79,255,0.45)" : "rgba(255,255,255,0.12)"}`,
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}>
      {children}
    </motion.button>
  );
}

// ─── EYEBROW LABEL ────────────────────────────────────────────────────────────
function Eyebrow({ children }) {
  return (
    <div className="font-mono" style={{
      fontSize: 9, letterSpacing: "0.32em",
      color: C.violet, opacity: 0.8,
      marginBottom: "1rem",
      display: "flex", alignItems: "center", gap: "0.5rem",
    }}>
      <span style={{ display: "inline-block", width: 20, height: 1, background: C.violet, opacity: 0.6 }} />
      {children}
      <span style={{ display: "inline-block", width: 20, height: 1, background: C.violet, opacity: 0.6 }} />
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
function SectionHeader({ eyebrow, line1, accent, center = false }) {
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: "3rem" }}>
      <div style={{ display: "flex", justifyContent: center ? "center" : "flex-start" }}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="font-hero" style={{
        fontSize: "clamp(42px, 6vw, 82px)",
        lineHeight: 0.95, color: "#fff", letterSpacing: "0.02em",
      }}>
        {line1} <span className="glow-violet" style={{ color: C.violet }}>{accent}</span>
      </h2>
    </div>
  );
}

// ─── ① HERO SECTION ───────────────────────────────────────────────────────────
function Hero({ scrollY }) {
  const y1 = useTransform(scrollY, [0, 500], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section style={{ position: "relative", minHeight: "100vh", overflow: "hidden", background: C.dark }}>

      {/* ── Ambient purple spotlight gradient (like reference image_5be660.jpg) ── */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `
          radial-gradient(ellipse 70% 80% at 65% 50%,
            rgba(140,30,255,0.22) 0%,
            rgba(185,79,255,0.10) 30%,
            transparent 65%
          ),
          radial-gradient(ellipse 50% 60% at 30% 60%,
            rgba(200,0,255,0.10) 0%,
            transparent 60%
          ),
          radial-gradient(ellipse 40% 40% at 80% 20%,
            rgba(255,61,245,0.08) 0%,
            transparent 55%
          )
        `,
      }} />

      {/* Animated violet orb — main spotlight */}
      <div className="orb-pulse" style={{
        position: "absolute", top: "5%", right: "5%", zIndex: 0, pointerEvents: "none",
        width: "min(700px, 60vw)", height: "min(700px, 60vw)",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(140,30,255,0.28) 0%, rgba(185,79,255,0.08) 45%, transparent 70%)",
        filter: "blur(40px)",
      }} />

      {/* Secondary magenta orb */}
      <div className="orb-pulse-2" style={{
        position: "absolute", bottom: "10%", left: "8%", zIndex: 0, pointerEvents: "none",
        width: "min(420px, 35vw)", height: "min(420px, 35vw)",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(200,0,220,0.18) 0%, transparent 70%)",
        filter: "blur(50px)",
      }} />

      <HexGrid id="hero-hex" opacity={0.04} />
      <DataStream side="left" />
      <DataStream side="right" />

      {/* Split layout */}
      <motion.div className="hero-split" style={{ y: y1, opacity, zIndex: 2 }}>

        {/* ── LEFT: Typography + CTA ── */}
        <div className="hero-left">
          <motion.div variants={fadeUpStagger(0.15)} initial="hidden" animate="visible">
            <Eyebrow>NEURAL AUGMENTATION PLATFORM</Eyebrow>
          </motion.div>

          <motion.h1
            className="font-hero glow-violet"
            variants={fadeUpStagger(0.25)}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: "clamp(62px, 9vw, 138px)",
              lineHeight: 0.90,
              color: "#fff",
              marginBottom: "1.25rem",
            }}>
            BEYOND<br />
            <span style={{ color: C.violet }}>HUMAN</span><br />
            LIMITS
          </motion.h1>

          <motion.p
            className="font-display"
            variants={fadeUpStagger(0.38)}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: "clamp(14px, 1.6vw, 18px)",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.50)",
              maxWidth: "30rem",
              marginBottom: "2.5rem",
            }}>
            The world's most advanced bio-neural augmentation platform.
            Merge silicon precision with organic cognition — and operate
            at the frontier of human potential.
          </motion.p>

          <motion.div
            variants={fadeUpStagger(0.50)}
            initial="hidden"
            animate="visible"
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            <PrimaryButton>BEGIN PROTOCOL <ArrowRight size={14} /></PrimaryButton>
            <GhostButton>EXPLORE AUGMENTS</GhostButton>
          </motion.div>

          {/* Quick stat strip */}
          <motion.div
            variants={fadeUpStagger(0.65)}
            initial="hidden"
            animate="visible"
            style={{
              display: "flex", gap: "2.5rem", flexWrap: "wrap",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(185,79,255,0.14)",
            }}>
            {[
              { val: "99.7%",   label: "Neural Sync" },
              { val: "0.3ms",   label: "Latency"     },
              { val: "2.4M+",   label: "Users"       },
            ].map(s => (
              <div key={s.label}>
                <div className="font-hero glow-violet"
                  style={{ fontSize: "clamp(24px,3vw,36px)", color: C.violet, lineHeight: 1 }}>
                  {s.val}
                </div>
                <div className="font-mono"
                  style={{ fontSize: 8, letterSpacing: "0.22em", color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Cyborg character image ── */}
        <div className="hero-right">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="float-anim"
            style={{ position: "relative" }}>

            {/* Glowing ring behind image */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              transform: "translate(-50%,-50%)",
              width: "85%", height: "85%",
              borderRadius: "9999px",
              background: "radial-gradient(circle, rgba(140,30,255,0.25) 0%, transparent 65%)",
              filter: "blur(36px)",
              zIndex: 0, pointerEvents: "none",
            }} />

            {/* Image wrapper with gloss overlay + corner brackets */}
            <div
              className="hero-image-wrap cyber-gloss"
              style={{ zIndex: 1 }}>
              <div className="bracket-tl" /><div className="bracket-tr" />
              <div className="bracket-bl" /><div className="bracket-br" />

              {/*
                ──────────────────────────────────────────────────────────────
                SWAP the src below with your local file path, e.g.:
                  src="/assets/cyborg_2.jpg"
                  or use an imported variable:
                  import cyborgImg from "./cyborg_2.jpg"; → src={cyborgImg}
                ──────────────────────────────────────────────────────────────
              */}
              <img
                src="/cyborg_2.jpg"
                alt="Cyborg character"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                  filter: "brightness(0.95) contrast(1.05) saturate(1.1)",
                }}
              />

              {/* Gradient overlay at bottom to blend image into page */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
                background: `linear-gradient(transparent, ${C.dark})`,
                pointerEvents: "none",
              }} />

              {/* HUD scan line overlay */}
              <motion.div style={{
                position: "absolute", left: 0, right: 0, height: 1,
                background: "linear-gradient(90deg,transparent,rgba(185,79,255,0.5),transparent)",
                boxShadow: "0 0 12px rgba(185,79,255,0.5)",
                zIndex: 3,
              }}
                animate={{ top: ["0%", "100%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Floating stat badge */}
              <div className="cyber-matte" style={{
                position: "absolute", bottom: "2rem", left: "1.2rem",
                padding: "0.6rem 1rem",
                display: "flex", alignItems: "center", gap: "0.6rem",
                borderRadius: 2,
              }}>
                <div style={{ position: "relative", width: 8, height: 8 }}>
                  <div className="ping-slow" style={{
                    position: "absolute", inset: 0, borderRadius: "9999px",
                    background: "#4fffb0",
                  }} />
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: "9999px",
                    background: "#4fffb0",
                  }} />
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: 7, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)" }}>NEURAL SYNC</div>
                  <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "#4fffb0" }}>ACTIVE · 99.7%</div>
                </div>
              </div>

              {/* Top-right version tag */}
              <div className="font-mono" style={{
                position: "absolute", top: "1.2rem", right: "1.2rem",
                fontSize: 8, letterSpacing: "0.2em",
                color: C.violet, opacity: 0.7,
              }}>
                CORTEX v4.2.1
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade into next section */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 120, zIndex: 3, pointerEvents: "none",
        background: `linear-gradient(transparent, ${C.dark})`,
      }} />
    </section>
  );
}

// ─── ② FEATURES SECTION ──────────────────────────────────────────────────────
const FEATURES = [
  { icon: Cpu,      title: "CORTEX ENGINE",  desc: "847 trillion-parameter neural depth. Self-optimizing inference mesh adapts to your biometric signature in real-time." },
  { icon: Eye,      title: "RETINAL HUD",    desc: "Persistent augmented overlay rendered at 240 Hz directly onto your optical cortex. Zero latency data streams." },
  { icon: Shield,   title: "EXO-SHIELD",     desc: "Quantum-encrypted perimeter defense with predictive threat modeling. Sub-millisecond countermeasures before vectors materialize." },
  { icon: Globe,    title: "MESH SYNC",      desc: "Seamless integration with the planetary cyborg mesh. Share cognition and coordinate via encrypted synaptic channels." },
  { icon: Zap,      title: "RAPID FORGE",    desc: "Exocortex acceleration protocol boosts cognitive throughput by 12×. Deadline-critical tasks execute in parallel fork threads." },
  { icon: Lock,     title: "BIO-CRYPT",      desc: "256-bit biometric encryption anchored to your neural signature. Unbreakable identity matrix across all augmentation layers." },
];

function FeatureCard({ icon: Icon, title, desc, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUpStagger(index * 0.08)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="clip-card cyber-matte cyber-shine"
      style={{
        padding: "1.75rem",
        border: `1px solid ${hover ? C.border : "rgba(185,79,255,0.10)"}`,
        boxShadow: hover ? `0 0 32px rgba(185,79,255,0.12)` : "none",
        transition: "all 0.3s ease",
        cursor: "default",
      }}>
      {/* Icon hex */}
      <div className="clip-hex" style={{
        width: 48, height: 48, marginBottom: "1.25rem",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: hover ? "rgba(185,79,255,0.14)" : "rgba(185,79,255,0.07)",
        border: `1px solid rgba(185,79,255,${hover ? 0.4 : 0.2})`,
        boxShadow: hover ? `0 0 16px rgba(185,79,255,0.22)` : "none",
        transition: "all 0.3s ease",
      }}>
        <Icon size={18} color={C.violet} />
      </div>

      {/* Tag */}
      <div className="font-mono" style={{
        fontSize: 7, letterSpacing: "0.28em",
        color: hover ? C.violet : "rgba(185,79,255,0.5)",
        marginBottom: "0.5rem",
        transition: "color 0.25s ease",
      }}>
        ◆ MODULE ACTIVE
      </div>

      <h3 className="font-hero" style={{
        fontSize: "clamp(20px,2.5vw,28px)", marginBottom: "0.75rem",
        color: hover ? "#fff" : "rgba(255,255,255,0.90)",
        letterSpacing: "0.03em",
        transition: "color 0.25s ease",
      }}>
        {title}
      </h3>

      <p className="font-display" style={{
        fontSize: 13, lineHeight: 1.7,
        color: "rgba(255,255,255,0.42)",
      }}>
        {desc}
      </p>
    </motion.div>
  );
}

function FeaturesSection() {
  return (
    <ScrollSection style={{ padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <HexGrid id="feat-hex" opacity={0.03} />
        <DataStream side="left" />
        <DataStream side="right" />

        {/* Ambient glow */}
        <div style={{
          position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
          width: "60%", height: "50%", pointerEvents: "none",
          background: "radial-gradient(ellipse, rgba(140,30,255,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />

        <SectionHeader eyebrow="AUGMENTATION MODULES" line1="CORE" accent="CAPABILITIES." center />

        <div className="features-grid">
          {FEATURES.map((f, i) => <FeatureCard key={i} {...f} index={i} />)}
        </div>
      </div>
    </ScrollSection>
  );
}

// ─── DIVIDER ─────────────────────────────────────────────────────────────────
function Divider({ color = C.violet }) {
  return (
    <div style={{ padding: "0 2rem" }}>
      <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${color}55,transparent)` }} />
    </div>
  );
}

// ─── ③ CTA SECTION ────────────────────────────────────────────────────────────
const CTA_STATS = [
  { icon: Wifi,      val: "2.4M+", label: "CONNECTED UNITS"  },
  { icon: BarChart2, val: "847T",  label: "PARAMS ACTIVE"    },
  { icon: Layers,    val: "72H",   label: "SLOTS REMAINING"  },
];

function CTASection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.15, 0.8]);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section ref={ref} style={{ position: "relative", padding: "6rem 2rem 5rem", overflow: "hidden" }}>

      {/* Ambient purple backdrop */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: `
          radial-gradient(ellipse 80% 60% at 50% 50%,
            rgba(120,20,220,0.18) 0%,
            rgba(185,79,255,0.06) 40%,
            transparent 70%
          )
        `,
      }} />
      <HexGrid id="cta-hex" opacity={0.04} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Eyebrow>INITIATE AUGMENTATION</Eyebrow>
          <h2 className="font-hero" style={{
            fontSize: "clamp(52px, 8vw, 110px)", lineHeight: 0.92,
            color: "#fff", marginBottom: "1.5rem",
          }}>
            READY TO<br />
            <span className="glow-violet" style={{ color: C.violet }}>EVOLVE?</span>
          </h2>
          <p className="font-display" style={{
            fontSize: "clamp(14px, 1.5vw, 18px)",
            color: "rgba(255,255,255,0.45)",
            maxWidth: "36rem", margin: "0 auto 2.5rem",
            lineHeight: 1.7,
          }}>
            Join 2.4 million augmented individuals operating at the frontier of
            human potential. The waiting list closes in 72 hours.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            <PrimaryButton>BEGIN PROTOCOL <ArrowRight size={14} /></PrimaryButton>
            <GhostButton>READ THE DOCS</GhostButton>
          </div>
        </motion.div>

        {/* Stat cards row */}
        <div className="cta-grid" style={{ maxWidth: 900, margin: "0 auto" }}>
          {/* Main gloss panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="clip-cta cyber-gloss cyber-shine"
            style={{ padding: "2.5rem", position: "relative", overflow: "hidden" }}>

            <motion.div style={{
              scale: glowScale, position: "absolute",
              top: "-3rem", right: "-3rem",
              width: "12rem", height: "12rem",
              borderRadius: "9999px",
              background: "radial-gradient(circle, rgba(185,79,255,0.14) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            <div className="font-mono" style={{ fontSize: 8, letterSpacing: "0.28em", color: C.violet, opacity: 0.7, marginBottom: "1rem" }}>
              ◆ AUGMENTATION STATUS
            </div>
            <div className="font-hero" style={{ fontSize: "clamp(28px,4vw,48px)", marginBottom: "1rem", lineHeight: 1 }}>
              WAITING LIST<br /><span className="glow-violet" style={{ color: C.violet }}>CLOSING SOON</span>
            </div>
            <p className="font-display" style={{ fontSize: 13, color: "rgba(255,255,255,0.40)", lineHeight: 1.7 }}>
              Secure your augmentation slot before the access window expires.
              Priority processing for early adopters. No hardware required at signup.
            </p>
          </motion.div>

          {/* Stat mini-cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {CTA_STATS.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 28 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="clip-card cyber-matte cyber-shine"
                style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "1.25rem 1.5rem", flex: 1, overflow: "hidden",
                }}>
                <div className="clip-hex" style={{
                  width: 44, height: 44, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(185,79,255,0.09)",
                  border: "1px solid rgba(185,79,255,0.24)",
                  boxShadow: "0 0 14px rgba(185,79,255,0.15)",
                }}>
                  <item.icon size={17} color={C.violet} />
                </div>
                <div>
                  <div className="font-mono glow-violet" style={{ fontSize: "1.6rem", color: C.violet, lineHeight: 1 }}>{item.val}</div>
                  <div className="font-mono" style={{ fontSize: 7, letterSpacing: "0.18em", color: "rgba(255,255,255,0.28)", marginTop: 4 }}>{item.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      display: "flex", flexWrap: "wrap",
      alignItems: "center", justifyContent: "space-between",
      gap: "1rem", padding: "1.75rem 2rem",
      borderTop: "1px solid rgba(185,79,255,0.12)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div className="clip-hex" style={{
          width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center",
          border: `1px solid ${C.violet}`, boxShadow: "0 0 8px rgba(185,79,255,0.45)",
        }}>
          <Hexagon size={8} color={C.violet} />
        </div>
        <span className="font-mono" style={{ fontSize: 10, letterSpacing: "0.25em", color: "rgba(255,255,255,0.35)" }}>
          CYBORGX © 2041
        </span>
      </div>
      <div className="font-mono" style={{ fontSize: 7, letterSpacing: "0.18em", color: "rgba(185,79,255,0.30)" }}>
        NEURAL PROTOCOL v4.2.1 · ALL AUGMENTATIONS RESERVED
      </div>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {["PRIVACY", "TERMS", "ETHICS"].map(l => (
          <span key={l} className="font-mono" style={{
            fontSize: 8, letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.30)", cursor: "pointer",
          }}>{l}</span>
        ))}
      </div>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function CyborgLanding() {
  const { scrollY } = useScroll();

  return (
    <div style={{ background: C.dark, color: "#fff", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{GLOBAL_CSS}</style>

      <ScanBeam />
      <Nav scrollY={scrollY} />

      {/* ① Hero */}
      <Hero scrollY={scrollY} />

      <Divider />

      {/* ② Features */}
      <FeaturesSection />

      <Divider color={C.magenta} />

      {/* ③ CTA */}
      <CTASection />

      <Footer />
    </div>
  );
}
