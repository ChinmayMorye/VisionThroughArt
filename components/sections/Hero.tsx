"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, Sparkles } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

/* ─────────────────────────────────────────────
   MAGNETIC CTA BUTTON
───────────────────────────────────────────── */
function MagneticButton({
  children,
  className,
  onClick,
  id,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
  variant?: "primary" | "secondary";
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150, mass: 0.15 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current;
    if (!btn) return;
    const { left, top, width, height } = btn.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.35);
    y.set((e.clientY - (top + height / 2)) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "relative px-8 py-3.5 rounded-full font-bold font-raleway transition-all duration-300 inline-flex items-center justify-center gap-2 select-none cursor-pointer outline-none border-2 text-base md:text-lg";

  const styles = {
    primary:
      "bg-coral-500 text-white border-transparent shadow-[0_8px_25px_rgba(242,105,83,0.25)] hover:shadow-[0_18px_40px_rgba(242,105,83,0.45)] hover:bg-coral-600",
    secondary:
      "bg-white text-gray-800 border-gray-200 shadow-[0_8px_25px_rgba(0,0,0,0.04)] hover:border-cyan-500 hover:text-cyan-600 hover:shadow-[0_18px_35px_rgba(11,189,196,0.25)]",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      id={id}
      style={{ x: springX, y: springY }}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${styles[variant]} ${className || ""}`}
    >
      {children}
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   FLOATING CREATIVE ICON  (profession icons around character)
───────────────────────────────────────────── */
function FloatingIcon({
  emoji,
  delay,
  x,
  y,
  size = 36,
  duration = 5,
  rotateAmt = 10,
}: {
  emoji: string;
  delay: number;
  x: string;
  y: string;
  size?: number;
  duration?: number;
  rotateAmt?: number;
}) {
  return (
    <motion.div
      className="absolute select-none pointer-events-none z-20"
      style={{ left: x, top: y, fontSize: size }}
      initial={{ opacity: 0, scale: 0, rotate: -20 }}
      animate={{
        opacity: [0, 1, 1, 0.85],
        scale: 1,
        y: [0, -14, 0, 12, 0],
        rotate: [0, rotateAmt, -rotateAmt * 0.5, rotateAmt * 0.3, 0],
      }}
      transition={{
        opacity: { delay, duration: 0.6, ease: "easeOut" },
        scale: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        y: { delay: delay + 0.6, duration, repeat: Infinity, ease: "easeInOut" },
        rotate: {
          delay: delay + 0.6,
          duration: duration * 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      {emoji}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SPARKLE DOT
───────────────────────────────────────────── */
function SparkDot({
  x,
  y,
  color,
  size = 4,
  delay = 0,
}: {
  x: string;
  y: string;
  color: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none z-10"
      style={{ left: x, top: y, width: size, height: size, background: color }}
      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

/* ─────────────────────────────────────────────
   OUTLINED CIRCLE ACCENT
───────────────────────────────────────────── */
function CircleAccent({
  x,
  y,
  size,
  color,
  delay = 0,
}: {
  x: string;
  y: string;
  size: number;
  color: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        border: `1.5px solid ${color}`,
        opacity: 0.3,
      }}
      animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

/* ─────────────────────────────────────────────
   CURSOR PATH SVG  (decorative squiggly path)
───────────────────────────────────────────── */
function CursorPathSVG() {
  const pathRef = useRef<SVGPathElement>(null);
  const [dashOffset, setDashOffset] = useState(800);

  useEffect(() => {
    const timer = setTimeout(() => {
      const animate = () => {
        setDashOffset((prev) => {
          const next = prev - 1.5;
          return next < -800 ? 800 : next;
        });
      };
      const interval = setInterval(animate, 20);
      return () => clearInterval(interval);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ overflow: "visible" }}
      aria-hidden="true"
    >
      {/* Gentle pen-tool bezier path across hero */}
      <path
        ref={pathRef}
        d="M 80 420 C 220 350, 340 500, 500 380 S 720 260, 900 340 S 1100 450, 1280 360"
        fill="none"
        stroke="#F26953"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        strokeDashoffset={dashOffset}
        opacity="0.12"
      />
      {/* Pen-tool node dots */}
      <circle cx="80" cy="420" r="3" fill="#F26953" opacity="0.2" />
      <circle cx="500" cy="380" r="3" fill="#0BBDC6" opacity="0.2" />
      <circle cx="900" cy="340" r="3" fill="#F26953" opacity="0.2" />
      <circle cx="1280" cy="360" r="3" fill="#0BBDC6" opacity="0.2" />

      {/* Second thin arc — cyan */}
      <path
        d="M 0 180 C 200 120, 450 220, 650 160 S 900 80, 1100 150 S 1300 200, 1440 130"
        fill="none"
        stroke="#0BBDC6"
        strokeWidth="1"
        strokeDasharray="4 14"
        strokeDashoffset={-dashOffset * 0.7}
        opacity="0.10"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   ABSTRACT BACKGROUND SHAPES
───────────────────────────────────────────── */
function AbstractShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large coral blob — top right */}
      <motion.div
        className="absolute -top-32 -right-20 w-[520px] h-[520px]"
        style={{
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          background:
            "radial-gradient(ellipse, rgba(242,105,83,0.13) 0%, rgba(242,105,83,0.04) 60%, transparent 100%)",
        }}
        animate={{
          scale: [1, 1.08, 1.04, 1],
          rotate: [0, 8, -4, 0],
          x: [0, 18, -8, 0],
          y: [0, -16, 8, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cyan blob — left mid */}
      <motion.div
        className="absolute top-1/3 -left-24 w-[360px] h-[360px]"
        style={{
          borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
          background:
            "radial-gradient(ellipse, rgba(11,189,198,0.09) 0%, rgba(11,189,198,0.03) 60%, transparent 100%)",
        }}
        animate={{
          scale: [1, 0.92, 1.06, 1],
          rotate: [0, -12, 6, 0],
          x: [0, -12, 16, 0],
          y: [0, 22, -12, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Small coral accent blob — bottom center */}
      <motion.div
        className="absolute bottom-16 left-1/3 w-[220px] h-[220px]"
        style={{
          borderRadius: "70% 30% 50% 50% / 30% 60% 40% 70%",
          background:
            "radial-gradient(ellipse, rgba(242,105,83,0.08) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.15, 0.95, 1], rotate: [0, 18, -8, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 6 }}
      />

      {/* Dot grid — top left */}
      <div
        className="absolute top-16 left-16 w-40 h-40"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(242,105,83,0.35) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          opacity: 0.3,
        }}
      />

      {/* Dot grid — bottom right */}
      <div
        className="absolute bottom-16 right-16 w-36 h-36"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(11,189,198,0.35) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          opacity: 0.25,
        }}
      />

      {/* Thin diagonal vector line — top */}
      <svg
        className="absolute top-0 left-0 w-full h-full"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <line
          x1="5%"
          y1="8%"
          x2="20%"
          y2="25%"
          stroke="#F26953"
          strokeWidth="1"
          opacity="0.08"
          strokeDasharray="3 8"
        />
        <line
          x1="78%"
          y1="70%"
          x2="95%"
          y2="88%"
          stroke="#0BBDC6"
          strokeWidth="1"
          opacity="0.08"
          strokeDasharray="3 8"
        />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────
   RIGHT COLUMN — character + floating icons
───────────────────────────────────────────── */
function CharacterColumn() {
  return (
    <motion.div
      className="relative w-full flex items-center justify-center"
      initial={{ opacity: 0, x: 60, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      {/* Soft ambient glow behind character */}
      <div
        className="absolute pointer-events-none"
        style={{
          inset: "-60px",
          background: [
            "radial-gradient(ellipse 52% 52% at 42% 52%, rgba(242,105,83,0.09) 0%, transparent 70%)",
            "radial-gradient(ellipse 46% 46% at 68% 48%, rgba(11,189,198,0.07) 0%, transparent 70%)",
          ].join(", "),
          filter: "blur(20px)",
        }}
      />

      {/* Floating profession icons — positioned around character */}
      <FloatingIcon emoji="✏️" delay={0.9} x="4%" y="12%" size={28} duration={4.8} rotateAmt={15} />
      <FloatingIcon emoji="🎨" delay={1.1} x="72%" y="6%" size={30} duration={5.2} rotateAmt={12} />
      <FloatingIcon emoji="⭐" delay={1.3} x="86%" y="38%" size={22} duration={3.9} rotateAmt={20} />
      <FloatingIcon emoji="💡" delay={1.5} x="80%" y="72%" size={26} duration={5.6} rotateAmt={10} />
      <FloatingIcon emoji="🖌️" delay={1.0} x="2%" y="54%" size={26} duration={4.5} rotateAmt={14} />
      <FloatingIcon emoji="✦" delay={0.8} x="58%" y="4%" size={20} duration={3.5} rotateAmt={25} />
      <FloatingIcon emoji="◆" delay={1.7} x="10%" y="78%" size={16} duration={6} rotateAmt={30} />

      {/* Sparkle dots around character */}
      <SparkDot x="16%" y="20%" color="#F26953" size={5} delay={0.5} />
      <SparkDot x="82%" y="24%" color="#0BBDC6" size={4} delay={1.2} />
      <SparkDot x="70%" y="80%" color="#F26953" size={4} delay={0.8} />
      <SparkDot x="8%" y="65%" color="#0BBDC6" size={5} delay={1.6} />
      <SparkDot x="88%" y="62%" color="#F26953" size={3} delay={2.0} />
      <SparkDot x="40%" y="92%" color="#0BBDC6" size={4} delay={1.4} />

      {/* Outlined circle accents */}
      <CircleAccent x="60%" y="8%" size={48} color="#F26953" delay={0} />
      <CircleAccent x="0%" y="35%" size={36} color="#0BBDC6" delay={1} />
      <CircleAccent x="75%" y="72%" size={56} color="#0BBDC6" delay={0.5} />
      <CircleAccent x="12%" y="5%" size={28} color="#F26953" delay={1.5} />

      {/* Character illustration — gentle float + hover scale */}
      <motion.div
        className="relative w-full max-w-[580px] md:max-w-[640px] lg:max-w-[700px] select-none"
        animate={{ y: [-12, 12, -12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{
          scale: 1.04,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        }}
      >
        <Image
          src="/drushti-hero.png"
          alt="Drushti Morye — Graphic Designer & Illustrator"
          width={1024}
          height={1024}
          className="w-full h-auto object-contain block"
          style={{ mixBlendMode: "multiply" }}
          unoptimized
          priority
          draggable={false}
        />
      </motion.div>

      {/* Paper-plane motif — subtle, bottom-left of character area */}
      <motion.svg
        className="absolute pointer-events-none z-10"
        style={{ bottom: "10%", left: "2%", width: 32, height: 32 }}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ opacity: 0, x: -10 }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          x: [0, 8, 0],
          y: [0, -5, 0],
          rotate: [10, 15, 10],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <path
          d="M2 16L28 4L20 28L14 18L2 16Z"
          stroke="#F26953"
          strokeWidth="1.5"
          fill="rgba(242,105,83,0.08)"
          strokeLinejoin="round"
        />
        <path d="M14 18L20 12" stroke="#F26953" strokeWidth="1.5" strokeLinecap="round" />
      </motion.svg>

      {/* Cursor / pointer motif */}
      <motion.svg
        className="absolute pointer-events-none z-10"
        style={{ top: "8%", right: "6%", width: 24, height: 24 }}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          rotate: [-5, 5, -5],
          y: [0, -4, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <path
          d="M5 3L19 12L12 13L9 20L5 3Z"
          stroke="#0BBDC6"
          strokeWidth="1.5"
          fill="rgba(11,189,198,0.1)"
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN HERO EXPORT
───────────────────────────────────────────── */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 px-6 md:px-12"
    >
      {/* ── Layered background ── */}
      <AbstractShapes />
      <CursorPathSVG />

      {/* ── Two-column editorial layout ── */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center relative z-10">

        {/* ════════════ LEFT — Text Content ════════════ */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-7"
        >

          {/* ── Badge pill ── */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-coral-50 border border-coral-200 text-coral-600 rounded-full px-4 py-1.5 text-sm font-semibold font-quicksand shadow-sm"
          >
            <Sparkles size={13} />
            Graphic Designer &amp; Illustrator
          </motion.div>

          {/* ── H1 Headline ── */}
          <motion.div variants={fadeUp}>
            <h1 className="text-[clamp(3.2rem,8vw,5.5rem)] font-black font-raleway leading-[0.88] tracking-tight text-black">
              I&apos;m{" "}
              <span className="relative inline-block">
                <span className="gradient-text-coral">Drushti</span>
                {/* Animated underline */}
                <motion.span
                  className="absolute -bottom-2 left-0 h-[3px] rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #F26953 0%, #0BBDC6 100%)",
                    width: "100%",
                  }}
                  initial={{ scaleX: 0, transformOrigin: "left" }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.0, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </h1>
          </motion.div>

          {/* ── Supporting copy ── */}
          <motion.div variants={fadeUp} className="space-y-1.5 -mt-1">
            <p className="text-xl md:text-2xl text-gray-600 font-medium leading-snug font-quicksand">
              the design girlie who turns
            </p>
            <p className="text-2xl md:text-3xl font-bold text-black font-raleway">
              &ldquo;just an idea&rdquo;
            </p>
            <p className="text-xl md:text-2xl text-gray-600 font-medium leading-snug font-quicksand">
              into
            </p>
            <p className="text-2xl md:text-3xl font-bold text-coral-500 font-raleway">
              &ldquo;damn, this looks good.&rdquo;
            </p>
            <p className="text-base text-gray-400 font-quicksand pt-1">
              Designs with vibe, depth, and a dash of delulu?{" "}
              <span className="gradient-text-cyan font-bold">Always.</span>
            </p>
          </motion.div>

          {/* ── Expertise tags — hover-lift ── */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {["Branding", "Illustration", "Ad Campaigns", "Digital Creatives", "Concept Art"].map(
              (tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ y: -3, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="border border-gray-200 text-gray-500 bg-white/60 hover:border-coral-300 hover:text-coral-500 hover:bg-coral-50/30 hover:shadow-[0_4px_14px_rgba(242,105,83,0.12)] transition-colors duration-300 text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-default select-none backdrop-blur-sm"
                >
                  {tag}
                </motion.span>
              )
            )}
          </motion.div>

          {/* ── CTA Buttons ── */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <MagneticButton
              variant="primary"
              id="hero-view-work-btn"
              onClick={() => handleNav("#works")}
            >
              ✨ My Portfolio
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              id="hero-hire-btn"
              onClick={() => handleNav("#contact")}
            >
              Hire Me
            </MagneticButton>
          </motion.div>

          {/* ── Stats row ── */}
          <motion.div
            variants={fadeUp}
            className="flex gap-8 pt-5 border-t border-gray-100/80 w-full"
          >
            {[
              { number: "50+", label: "Projects" },
              { number: "15+", label: "Brands" },
              { number: "2+", label: "Years" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-2xl md:text-3xl font-black font-raleway gradient-text-coral leading-none">
                  {stat.number}
                </p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* ════════════ RIGHT — Character ════════════ */}
        <div className="flex items-center justify-center lg:justify-end">
          <CharacterColumn />
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        style={{ opacity: scrollOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
