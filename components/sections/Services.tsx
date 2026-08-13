"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Layers, PenTool, Megaphone, Share2,
  Package, Compass, Sparkles,
} from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

/* ════════════════════════════════════════════════
   DATA
════════════════════════════════════════════════ */
const SERVICES = [
  { id: "branding",  label: "Branding &\nIdentity",   Icon: Layers,    coral: true  },
  { id: "illust",    label: "Illustration",             Icon: PenTool,   coral: false },
  { id: "social",    label: "Social Media\nCreatives",  Icon: Share2,    coral: true  },
  { id: "packaging", label: "Packaging\nDesign",        Icon: Package,   coral: false },
  { id: "ads",       label: "Ad Campaigns",             Icon: Megaphone, coral: true  },
  { id: "art",       label: "Art Direction",            Icon: Compass,   coral: false },
  { id: "other",     label: "Other Works",              Icon: Sparkles,  coral: true  },
];

/* ════════════════════════════════════════════════
   ORBIT GEOMETRY  (fixed-px canvas approach)
   This is the most reliable method — no framer x/y
   conflicts with CSS positioning.
════════════════════════════════════════════════ */
const CW   = 840;   // canvas width px
const CH   = 900;   // canvas height px (extra for labels)
const CX   = 420;   // orbit center X
const CY   = 440;   // orbit center Y
const OR   = 308;   // orbit radius
const BD   = 96;    // bubble diameter

function angleDeg(i: number, n: number) {
  // 0° = top (12 o'clock)
  return (i / n) * 2 * Math.PI - Math.PI / 2;
}

/* ════════════════════════════════════════════════
   ANIMATED DOT along orbit ring
════════════════════════════════════════════════ */
function OrbitDot({
  r, color, dur, delay: d,
}: { r: number; color: string; dur: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none z-0"
      style={{
        width: 10, height: 10,
        background: color,
        boxShadow: `0 0 12px 4px ${color}80`,
        top: CY - 5,
        left: CX - 5,
      }}
      animate={{ x: [0, r, 0, -r, 0], y: [-r, 0, r, 0, -r] }}
      transition={{ duration: dur, repeat: Infinity, ease: "linear", delay: d }}
    />
  );
}

/* ════════════════════════════════════════════════
   SERVICE BUBBLE
   Outer div: pure CSS absolute positioning (no framer transform conflict)
   Inner motion.div: entrance + hover only
════════════════════════════════════════════════ */
function ServiceBubble({
  service, bx, by, idx,
}: {
  service: typeof SERVICES[0];
  bx: number; by: number; idx: number;
}) {
  const accent = service.coral ? "#F26953" : "#0BBDC6";
  const iconD  = Math.round(BD * 0.52);

  return (
    <div
      className="absolute flex flex-col items-center"
      style={{ left: bx, top: by, width: BD, marginLeft: -BD / 2, marginTop: -BD / 2, zIndex: 20 }}
    >
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.35 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.55, delay: 0.06 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.11, y: -8, rotate: 2,
          transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
      >
        {/* ── Circle shell ── */}
        <div
          className="relative flex items-center justify-center rounded-full cursor-default select-none"
          style={{
            width: BD, height: BD,
            background: "rgba(255,255,255,0.97)",
            border: `2px solid rgba(255,255,255,0.92)`,
            boxShadow: [
              "0 16px 52px rgba(0,0,0,0.10)",
              "0 4px 16px rgba(0,0,0,0.06)",
              `0 0 0 0px ${accent}00`,
              "inset 0 1.5px 0 rgba(255,255,255,0.9)",
            ].join(", "),
            transition: "box-shadow 0.32s ease, border-color 0.32s ease",
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.boxShadow = [
              `0 20px 60px ${accent}3A`,
              `0 6px 20px ${accent}28`,
              `0 0 0 3px ${accent}28`,
              "inset 0 1.5px 0 rgba(255,255,255,0.9)",
            ].join(", ");
            el.style.borderColor = `${accent}55`;
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.boxShadow = [
              "0 16px 52px rgba(0,0,0,0.10)",
              "0 4px 16px rgba(0,0,0,0.06)",
              "0 0 0 0px transparent",
              "inset 0 1.5px 0 rgba(255,255,255,0.9)",
            ].join(", ");
            el.style.borderColor = "rgba(255,255,255,0.92)";
          }}
        >
          {/* Inner radial highlight */}
          <div className="absolute inset-0 rounded-full" style={{
            background: `radial-gradient(circle at 36% 30%, ${accent}20 0%, transparent 62%)`,
          }} />

          {/* Colored icon pill */}
          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: iconD, height: iconD,
              background: service.coral
                ? "linear-gradient(135deg, #F26953 0%, #ff8a72 100%)"
                : "linear-gradient(135deg, #0BBDC6 0%, #11d6e0 100%)",
              boxShadow: `0 6px 24px ${accent}60`,
            }}
          >
            <service.Icon size={Math.round(iconD * 0.50)} color="white" strokeWidth={2.2} />
          </div>
        </div>

        {/* Label text below */}
        <p
          className="text-center font-bold font-raleway leading-snug mt-2.5 pointer-events-none"
          style={{ fontSize: 11, color: "#1a1a1a", whiteSpace: "pre-line", maxWidth: BD * 1.45 }}
        >
          {service.label}
        </p>
      </motion.div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   DECORATIVE BACKGROUND LAYER
════════════════════════════════════════════════ */
function BgDecor() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Large coral blob — top right */}
      <div style={{
        position: "absolute", top: -80, right: -80,
        width: 480, height: 480, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(242,105,83,0.09) 0%, transparent 70%)",
      }} />

      {/* Large cyan blob — bottom left */}
      <div style={{
        position: "absolute", bottom: -80, left: -80,
        width: 420, height: 420, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(11,189,198,0.08) 0%, transparent 70%)",
      }} />

      {/* Medium coral blob — mid left */}
      <motion.div
        style={{
          position: "absolute", top: "35%", left: "-6%",
          width: 220, height: 220, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(242,105,83,0.06) 0%, transparent 70%)",
        }}
        animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Dotted grid — top left */}
      <div className="absolute top-10 left-10 w-40 h-40 opacity-[0.09]" style={{
        backgroundImage: "radial-gradient(#0BBDC6 1.5px, transparent 1.5px)",
        backgroundSize: "20px 20px",
      }} />
      {/* Dotted grid — bottom right */}
      <div className="absolute bottom-10 right-10 w-40 h-40 opacity-[0.09]" style={{
        backgroundImage: "radial-gradient(#F26953 1.5px, transparent 1.5px)",
        backgroundSize: "20px 20px",
      }} />

      {/* Floating coral star — left */}
      <motion.div
        className="absolute top-[30%] left-7 opacity-[0.32]"
        animate={{ y: [-8, 8, -8], rotate: 20 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="24" height="24" viewBox="0 0 22 22" fill="#F26953">
          <path d="M11 1l2.4 7.4H21l-6.2 4.5 2.4 7.4L11 16l-6.2 4.3 2.4-7.4L1 8.4h7.6z" />
        </svg>
      </motion.div>

      {/* Floating cyan star — right */}
      <motion.div
        className="absolute bottom-[28%] right-10 opacity-[0.26]"
        animate={{ y: [8, -8, 8], rotate: -16 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="20" height="20" viewBox="0 0 22 22" fill="#0BBDC6">
          <path d="M11 1l2.4 7.4H21l-6.2 4.5 2.4 7.4L11 16l-6.2 4.3 2.4-7.4L1 8.4h7.6z" />
        </svg>
      </motion.div>

      {/* 4-pointed coral sparkle */}
      <motion.div
        className="absolute top-[18%] left-[22%] opacity-[0.22]"
        animate={{ rotate: 360, scale: [1, 1.3, 1] }}
        transition={{ rotate: { duration: 18, repeat: Infinity, ease: "linear" }, scale: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#F26953">
          <path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.2L12 17l-6.2 3.9 2.4-7.2L2 9.2h7.6z" />
        </svg>
      </motion.div>

      {/* Spinning outlined triangle */}
      <motion.div
        className="absolute top-16 right-20 w-10 h-10 opacity-[0.18]"
        animate={{ rotate: 360, y: [0, -7, 0] }}
        transition={{ rotate: { duration: 22, repeat: Infinity, ease: "linear" }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#F26953" strokeWidth="2.5">
          <polygon points="50,8 94,87 6,87" />
        </svg>
      </motion.div>

      {/* Squiggle line */}
      <motion.div
        className="absolute bottom-16 left-[22%] opacity-[0.16]"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="80" height="20" viewBox="0 0 100 28" fill="none" stroke="#F26953" strokeWidth="2" strokeLinecap="round">
          <path d="M0,14 C15,0 25,28 40,14 C55,0 65,28 80,14 C90,5 100,18 100,14" />
        </svg>
      </motion.div>

      {/* Small floating circles */}
      <motion.div
        className="absolute top-1/2 left-5 w-4 h-4 rounded-full border-2 border-coral-300 opacity-35"
        animate={{ y: [0, -16, 0], scale: [1, 1.25, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-24 right-[32%] w-2.5 h-2.5 rounded-full border-2 border-cyan-400 opacity-30"
        animate={{ y: [0, 12, 0], x: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </div>
  );
}

/* ════════════════════════════════════════════════
   MAIN EXPORT
════════════════════════════════════════════════ */
export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Responsive canvas scale */
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const upd = () => {
      const available = Math.min(window.innerWidth - 48, CW);
      setScale(available / CW);
    };
    upd();
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);

  /* Mouse parallax — desktop only */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || scale < 0.8) return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.013);
    my.set((e.clientY - r.top - r.height / 2) * 0.013);
  }, [mx, my, scale]);
  const onMouseLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);

  /* Character dimensions (PNG: 1024 × 682) */
  const charW = 480;
  const charH = Math.round(charW * (682 / 1024));   // ≈ 320px

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative section-pad px-6 md:px-12 overflow-hidden scroll-mt-24"
      style={{
        background: "linear-gradient(160deg, #ffffff 0%, #fafafa 55%, rgba(11,189,198,0.025) 100%)",
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <BgDecor />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="text-center mb-14 md:mb-16"
        >
          <motion.p variants={fadeUp}
            className="text-coral-500 font-bold text-xs uppercase tracking-[4px] mb-3 font-quicksand">
            What I Do Best
          </motion.p>
          <motion.h2 variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black">
            Services &amp;{" "}
            <span className="gradient-text-coral">Expertise</span>
          </motion.h2>
          <motion.p variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand">
            From concept to final deliverable — I bring your creative vision to life with precision and personality.
          </motion.p>
        </motion.div>

        {/* ── Canvas wrapper — scales on small screens ── */}
        <div
          className="mx-auto"
          style={{
            width: CW,
            height: CH,
            maxWidth: "100%",
            transformOrigin: "top center",
            transform: `scale(${scale})`,
            marginBottom: scale < 1 ? `${(CH * scale) - CH}px` : 0,
          }}
        >
          {/* Parallax motion wrapper */}
          <motion.div
            style={{ width: CW, height: CH, position: "relative", x: sx, y: sy }}
          >

            {/* ════ RING SYSTEM — 4 layers ════ */}

            {/* Ring 0: outermost slow-rotating dashed */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: OR * 2 + BD + 36,
                height: OR * 2 + BD + 36,
                top:  CY - OR - BD / 2 - 18,
                left: CX - OR - BD / 2 - 18,
                border: "1px dashed rgba(242,105,83,0.13)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            />

            {/* Ring 1: main orbit ring — visible & solid */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: OR * 2,
                height: OR * 2,
                top:  CY - OR,
                left: CX - OR,
                border: "2px solid rgba(242,105,83,0.22)",
                boxShadow: [
                  "0 0 0 1px rgba(11,189,198,0.07) inset",
                  "0 0 60px rgba(242,105,83,0.03) inset",
                ].join(", "),
              }}
            />

            {/* Ring 2: inner dashed counter-spinning */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: OR * 0.62 * 2,
                height: OR * 0.62 * 2,
                top:  CY - OR * 0.62,
                left: CX - OR * 0.62,
                border: "1.5px dashed rgba(11,189,198,0.17)",
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
            />

            {/* Ring 3: innermost subtle solid */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: OR * 0.3 * 2,
                height: OR * 0.3 * 2,
                top:  CY - OR * 0.3,
                left: CX - OR * 0.3,
                border: "1px solid rgba(242,105,83,0.08)",
              }}
            />

            {/* ════ ANIMATED ORBIT DOTS ════ */}
            <OrbitDot r={OR} color="#F26953" dur={14} delay={0} />
            <OrbitDot r={OR} color="#0BBDC6" dur={14} delay={7} />
            <OrbitDot r={OR} color="#F26953" dur={26} delay={4} />

            {/* ════ CHARACTER BACKDROP PLATE ════ */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  charW * 0.88,
                height: charW * 0.88,
                top:  CY - (charW * 0.88) / 2,
                left: CX - (charW * 0.88) / 2,
                background: [
                  "radial-gradient(ellipse at 40% 34%,",
                  "rgba(242,105,83,0.14) 0%,",
                  "rgba(11,189,198,0.10) 46%,",
                  "rgba(255,255,255,0.0) 72%)",
                ].join(""),
                border: "1.5px solid rgba(242,105,83,0.10)",
              }}
            />

            {/* ════ CENTRAL AMBIENT GLOW ════ */}
            <div
              className="absolute pointer-events-none"
              style={{
                width:  charW * 1.1,
                height: charH * 2.0,
                top:  CY - charH,
                left: CX - (charW * 1.1) / 2,
                background: "radial-gradient(ellipse, rgba(242,105,83,0.09) 0%, rgba(11,189,198,0.06) 52%, transparent 78%)",
                filter: "blur(44px)",
              }}
            />

            {/* ════ GROUND SHADOW (elevation realism) ════ */}
            <div
              className="absolute pointer-events-none"
              style={{
                width:  charW * 0.55,
                height: 28,
                top:  CY + charH / 2 - 10,
                left: CX - (charW * 0.55) / 2,
                background: "radial-gradient(ellipse, rgba(0,0,0,0.13) 0%, transparent 70%)",
                filter: "blur(14px)",
              }}
            />

            {/* ════ CHARACTER IMAGE ════
                 Outer div: pure CSS pixel centering — never touched by framer.
                 Inner div: framer handles only opacity entrance.
                 Innermost div: float animation. */}
            <div
              className="absolute z-10 pointer-events-none"
              style={{ width: charW, top: CY - charH / 2, left: CX - charW / 2 }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.85, delay: 0.15 }}
              >
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/drushti-services.png"
                    alt="Drushti Morye — Creative Designer & Illustrator"
                    width={1024}
                    height={682}
                    className="w-full h-auto object-contain"
                    style={{
                      filter: [
                        "drop-shadow(0 40px 80px rgba(242,105,83,0.26))",
                        "drop-shadow(0 12px 32px rgba(11,189,198,0.15))",
                        "drop-shadow(0 2px 8px rgba(0,0,0,0.11))",
                      ].join(" "),
                    }}
                    priority
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* ════ SERVICE BUBBLES ════ */}
            {SERVICES.map((service, i) => {
              const angle = angleDeg(i, SERVICES.length);
              const bx = CX + Math.cos(angle) * OR;
              const by = CY + Math.sin(angle) * OR;
              return (
                <ServiceBubble
                  key={service.id}
                  service={service}
                  bx={bx}
                  by={by}
                  idx={i}
                />
              );
            })}

          </motion.div>
        </div>

      </div>
    </section>
  );
}
