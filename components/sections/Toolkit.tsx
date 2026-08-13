"use client";

import React, { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";

/* ══════════════════════════════════════════════════════════
   BRAND TOKENS
══════════════════════════════════════════════════════════ */
const CORAL = "#F26953";
const CYAN = "#0BBDC6";

/* ══════════════════════════════════════════════════════════
   SVG LOGOS — brand-accurate, full colour
══════════════════════════════════════════════════════════ */

function AdobeEmblem({ bg, fg, letters }: { bg: string; fg: string; letters: string }) {
  return (
    <svg viewBox="0 0 52 52" fill="none" className="w-full h-full">
      <rect x="1" y="1" width="50" height="50" rx="12" fill={bg} />
      <text x="26" y="35" textAnchor="middle" fill={fg} fontSize="20" fontWeight="900"
        fontFamily="'Raleway','Arial',sans-serif" letterSpacing="-0.5">
        {letters}
      </text>
    </svg>
  );
}

const FigmaLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#1E1E1E" />
    <g transform="translate(14,9)">
      <rect x="0" y="0" width="12" height="12" rx="3.5" fill="#F24E1E" />
      <rect x="12" y="0" width="12" height="12" rx="3.5" fill="#FF7262" />
      <rect x="0" y="12" width="12" height="12" rx="3.5" fill="#A259FF" />
      <circle cx="18" cy="18" r="6" fill="#1ABCFE" />
      <rect x="0" y="24" width="12" height="12" rx="3.5" fill="#0ACF83" />
    </g>
  </svg>
);

const ProcreateLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#111" />
    <defs>
      <linearGradient id="pcg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7B61FF" />
        <stop offset="100%" stopColor="#00C2CB" />
      </linearGradient>
    </defs>
    <path d="M26 10C18 10 12 16 12 23C12 28.5 15.5 32 19 35L19 40L26 37L33 40L33 35C36.5 32 40 28.5 40 23C40 16 34 10 26 10Z"
      fill="url(#pcg)" />
    <ellipse cx="22.5" cy="24" rx="2.5" ry="3" fill="white" />
    <ellipse cx="29.5" cy="24" rx="2.5" ry="3" fill="white" />
  </svg>
);

const CanvaLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#7D2AE8" />
    <text x="26" y="36" textAnchor="middle" fill="white" fontSize="28" fontWeight="900" fontFamily="Georgia,serif">C</text>
    <circle cx="39" cy="13" r="5" fill="#FF7262" />
  </svg>
);

const MayaLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#1A1A2E" />
    <path d="M15 39L15 17L22 28L29 17L35 28L29 39" stroke="#00BCD4" strokeWidth="3.5"
      strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="35" cy="14" r="5" fill="#7B61FF" />
  </svg>
);

const ChatGPTLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#10A37F" />
    <path d="M26 11C20 11 15 16 15 22C15 24.5 15.8 27 17 28.8L15 40L25.5 37.5C25.9 37.6 26.4 37.7 26 37.7C32 37.7 37 32.5 37 26.5C37 20.5 32 11 26 11Z"
      fill="white" fillOpacity="0.9" />
    <circle cx="21" cy="25" r="2.5" fill="#10A37F" />
    <circle cx="26" cy="25" r="2.5" fill="#10A37F" />
    <circle cx="31" cy="25" r="2.5" fill="#10A37F" />
  </svg>
);

const CLAUDE_RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => ({
  x2: Number((26 + 13 * Math.cos((angle * Math.PI) / 180)).toFixed(4)),
  y2: Number((26 + 13 * Math.sin((angle * Math.PI) / 180)).toFixed(4)),
  thick: i % 2 === 0,
}));

const ClaudeLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#D97757" />
    {CLAUDE_RAYS.map((ray, i) => (
      <line key={i} x1="26" y1="26"
        x2={ray.x2} y2={ray.y2}
        stroke="white"
        strokeWidth={ray.thick ? "2.8" : "1.6"}
        strokeLinecap="round"
        opacity={ray.thick ? 1 : 0.55}
      />
    ))}
    <circle cx="26" cy="26" r="4" fill="white" />
  </svg>
);

const GeminiLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="white" />
    <defs>
      <linearGradient id="gem-g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#9C27B0" />
        <stop offset="100%" stopColor="#F44336" />
      </linearGradient>
    </defs>
    <path d="M26 9C26 9 28 19 38 22C28 25 26 35 26 35C26 35 24 25 14 22C24 19 26 9 26 9Z" fill="url(#gem-g)" />
    <path d="M26 31C26 31 27.4 36.2 31.5 37.5C27.4 38.8 26 44 26 44C26 44 24.6 38.8 20.5 37.5C24.6 36.2 26 31 26 31Z"
      fill="url(#gem-g)" opacity="0.65" />
  </svg>
);

const FireflyLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#EA1601" />
    <text x="26" y="35" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="Georgia,serif">Fi</text>
    <circle cx="39" cy="14" r="4.5" fill="#FF7262" opacity="0.9" />
  </svg>
);

const FreepikLogo = () => (
  <svg viewBox="0 0 52 52" className="w-full h-full">
    <rect x="1" y="1" width="50" height="50" rx="12" fill="#1273EB" />
    <path d="M16 36V16H27C31.8 16 36 19.2 36 24C36 28.8 31.8 32 27 32H22V36Z" fill="white" />
    <circle cx="37" cy="32" r="6" fill="#FF7262" />
  </svg>
);

/* ══════════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════════ */
const CATEGORIES = [
  {
    key: "design",
    label: "DESIGN",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={CORAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    ),
    accent: CORAL,
    bgTint: "rgba(242,105,83,0.038)",
    borderColor: "rgba(242,105,83,0.20)",
    shadowColor: "rgba(242,105,83,0.10)",
    tools: [
      { id: "ps",        name: "Photoshop",   logo: <AdobeEmblem bg="#001E36" fg="#31A8FF" letters="Ps" /> },
      { id: "ai",        name: "Illustrator", logo: <AdobeEmblem bg="#FF9A00" fg="#330000" letters="Ai" /> },
      { id: "figma",     name: "Figma",       logo: <FigmaLogo /> },
      { id: "procreate", name: "Procreate",   logo: <ProcreateLogo /> },
      { id: "canva",     name: "Canva",       logo: <CanvaLogo /> },
      { id: "lr",        name: "Lightroom",   logo: <AdobeEmblem bg="#001E36" fg="#31A8FF" letters="Lr" /> },
    ],
  },
  {
    key: "ai",
    label: "AI TOOLS",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1" fill={CYAN} stroke="none" />
      </svg>
    ),
    accent: CYAN,
    bgTint: "rgba(11,189,198,0.038)",
    borderColor: "rgba(11,189,198,0.20)",
    shadowColor: "rgba(11,189,198,0.10)",
    tools: [
      { id: "chatgpt", name: "ChatGPT",       logo: <ChatGPTLogo /> },
      { id: "claude",  name: "Claude",        logo: <ClaudeLogo /> },
      { id: "gemini",  name: "Gemini",        logo: <GeminiLogo /> },
      { id: "firefly", name: "Adobe Firefly", logo: <FireflyLogo /> },
      { id: "freepik", name: "Freepik AI",    logo: <FreepikLogo /> },
    ],
  },
  {
    key: "motion",
    label: "MOTION",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={CORAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.18" />
        <path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5" />
      </svg>
    ),
    accent: CORAL,
    bgTint: "rgba(242,105,83,0.038)",
    borderColor: "rgba(242,105,83,0.20)",
    shadowColor: "rgba(242,105,83,0.10)",
    tools: [
      { id: "ae", name: "After Effects", logo: <AdobeEmblem bg="#00005B" fg="#9999FF" letters="Ae" /> },
      { id: "pr", name: "Premiere Pro",  logo: <AdobeEmblem bg="#00005B" fg="#E77BFF" letters="Pr" /> },
    ],
  },
  {
    key: "3d",
    label: "3D",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    accent: CYAN,
    bgTint: "rgba(11,189,198,0.038)",
    borderColor: "rgba(11,189,198,0.20)",
    shadowColor: "rgba(11,189,198,0.10)",
    tools: [
      { id: "maya", name: "Autodesk Maya", logo: <MayaLogo /> },
    ],
  },
] as const;

type CategoryData = typeof CATEGORIES[number];
type ToolEntry = CategoryData["tools"][number];

/* ══════════════════════════════════════════════════════════
   TOOL TILE — large icon with 3D tilt + float
══════════════════════════════════════════════════════════ */
function ToolTile({ tool, accent, delay }: { tool: ToolEntry; accent: string; delay: number }) {
  const tileRef = useRef<HTMLDivElement>(null);
  const rX = useMotionValue(0);
  const rY = useMotionValue(0);
  const sX = useSpring(rX, { stiffness: 220, damping: 22 });
  const sY = useSpring(rY, { stiffness: 220, damping: 22 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = tileRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 20);
    rY.set(((e.clientX - rect.left) / rect.width - 0.5) * 20);
  }, [rX, rY]);

  const onLeave = useCallback(() => { rX.set(0); rY.set(0); }, [rX, rY]);

  return (
    <motion.div
      className="flex flex-col items-center gap-2.5 cursor-default select-none group"
      initial={{ opacity: 0, y: 18, scale: 0.82 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-6px" }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Continuous floating */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2 + delay * 0.7, repeat: Infinity, ease: "easeInOut", delay: delay * 0.4 }}
        style={{ perspective: "500px" }}
      >
        <motion.div
          ref={tileRef}
          style={{ rotateX: sX, rotateY: sY, transformStyle: "preserve-3d" }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          whileHover={{ y: -7, scale: 1.1, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
          className="relative"
        >
          {/* Glow halo */}
          <div
            className="absolute inset-[-12px] rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${accent}25 0%, transparent 70%)`,
              filter: "blur(12px)",
            }}
          />
          {/* 88px tile */}
          <div
            className="w-[82px] h-[82px] md:w-[88px] md:h-[88px] rounded-[20px] flex items-center justify-center bg-white transition-all duration-300 overflow-hidden"
            style={{
              boxShadow: "0 3px 12px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,1)",
              border: "1.5px solid rgba(0,0,0,0.055)",
              padding: "10px",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget as HTMLElement;
              t.style.boxShadow = `0 14px 32px ${accent}32, 0 4px 14px ${accent}18, inset 0 1px 0 rgba(255,255,255,1)`;
              t.style.borderColor = `${accent}45`;
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget as HTMLElement;
              t.style.boxShadow = "0 3px 12px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,1)";
              t.style.borderColor = "rgba(0,0,0,0.055)";
            }}
          >
            {tool.logo}
          </div>
        </motion.div>
      </motion.div>

      {/* Label */}
      <span className="text-[11.5px] font-semibold font-quicksand text-center text-neutral-400 group-hover:text-neutral-700 transition-colors duration-200 max-w-[84px] leading-tight">
        {tool.name}
      </span>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   CATEGORY CARD — white card with 3D tilt
══════════════════════════════════════════════════════════ */
function CategoryCard({
  data,
  delay,
  className = "",
}: {
  data: CategoryData;
  delay: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rX = useMotionValue(0);
  const rY = useMotionValue(0);
  const sX = useSpring(rX, { stiffness: 55, damping: 20 });
  const sY = useSpring(rY, { stiffness: 55, damping: 20 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 5);
    rY.set(((e.clientX - rect.left) / rect.width - 0.5) * 5);
  }, [rX, rY]);

  const onLeave = useCallback(() => { rX.set(0); rY.set(0); }, [rX, rY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={{ perspective: "1400px" }}
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX: sX, rotateY: sY, transformStyle: "preserve-3d" }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={{
          boxShadow: `0 24px 56px ${data.shadowColor}, 0 6px 20px rgba(0,0,0,0.06)`,
          transition: { duration: 0.3 },
        }}
        className="relative rounded-[24px] p-7 flex flex-col gap-6 h-full overflow-hidden"
      >
        {/* Card surface */}
        <div
          className="absolute inset-0 rounded-[24px]"
          style={{
            background: `linear-gradient(140deg, #ffffff 50%, ${data.bgTint} 100%)`,
            border: `1.5px solid ${data.borderColor}`,
            boxShadow: `0 6px 24px rgba(0,0,0,0.045), 0 1px 4px rgba(0,0,0,0.03)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-6 h-full">
          {/* Header */}
          <div className="flex items-center gap-3">
            {/* Icon pill */}
            <div
              className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
              style={{ background: `${data.accent}14`, border: `1px solid ${data.accent}28` }}
            >
              {data.icon}
            </div>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span
                className="text-[13px] font-black font-raleway uppercase tracking-[2.5px] whitespace-nowrap"
                style={{ color: data.accent }}
              >
                {data.label}
              </span>
              <div
                className="flex-1 h-[1.5px] rounded-full"
                style={{ background: `linear-gradient(90deg, ${data.accent}55, transparent)` }}
              />
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: data.accent }} />
            </div>
          </div>

          {/* Tools */}
          <div className="flex flex-wrap gap-5 items-start">
            {data.tools.map((tool, i) => (
              <ToolTile
                key={tool.id}
                tool={tool}
                accent={data.accent}
                delay={delay + 0.07 + i * 0.045}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   BACKGROUND — large organic blobs + decorative workspace
══════════════════════════════════════════════════════════ */
function SectionBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">

      {/* ── BIG coral organic blob — left side ── */}
      <div
        className="absolute"
        style={{
          left: "-180px",
          top: "-80px",
          width: "520px",
          height: "520px",
          background: `radial-gradient(ellipse at 50% 50%, rgba(242,105,83,0.14) 0%, rgba(242,105,83,0.07) 45%, transparent 72%)`,
          borderRadius: "62% 38% 56% 44% / 44% 58% 42% 56%",
        }}
      />

      {/* ── BIG cyan organic blob — top-right ── */}
      <div
        className="absolute"
        style={{
          right: "-160px",
          top: "-60px",
          width: "480px",
          height: "480px",
          background: `radial-gradient(ellipse at 50% 50%, rgba(11,189,198,0.12) 0%, rgba(11,189,198,0.06) 45%, transparent 72%)`,
          borderRadius: "44% 56% 38% 62% / 56% 42% 58% 44%",
        }}
      />

      {/* ── Medium coral blob — bottom-left ── */}
      <div
        className="absolute"
        style={{
          left: "-80px",
          bottom: "-100px",
          width: "380px",
          height: "380px",
          background: `radial-gradient(ellipse at 50% 50%, rgba(242,105,83,0.09) 0%, rgba(242,105,83,0.04) 50%, transparent 74%)`,
          borderRadius: "50% 50% 38% 62% / 62% 44% 56% 38%",
        }}
      />

      {/* ── Medium cyan blob — bottom-right ── */}
      <div
        className="absolute"
        style={{
          right: "-100px",
          bottom: "-80px",
          width: "360px",
          height: "360px",
          background: `radial-gradient(ellipse at 50% 50%, rgba(11,189,198,0.10) 0%, rgba(11,189,198,0.04) 50%, transparent 74%)`,
          borderRadius: "56% 44% 62% 38% / 38% 62% 44% 56%",
        }}
      />

      {/* ══ DECORATIVE WORKSPACE ELEMENTS ══ */}

      {/* Bezier pen tool — far left */}
      <motion.div
        className="absolute"
        style={{ left: "2%", top: "28%" }}
        animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none" opacity="0.65">
          {/* Bezier path */}
          <path d="M20 90 C20 36, 90 36, 90 90" stroke={CORAL} strokeWidth="2.2" fill="none" strokeDasharray="6 4.5" />
          {/* Control lines */}
          <line x1="20" y1="90" x2="20" y2="36" stroke={CORAL} strokeWidth="1.4" opacity="0.45" />
          <line x1="90" y1="90" x2="90" y2="36" stroke={CORAL} strokeWidth="1.4" opacity="0.45" />
          {/* Control point squares */}
          <rect x="15" y="30" width="10" height="10" rx="2.5" fill="white" stroke={CORAL} strokeWidth="2" />
          <rect x="85" y="30" width="10" height="10" rx="2.5" fill="white" stroke={CORAL} strokeWidth="2" />
          {/* Anchor diamonds */}
          <rect x="13.5" y="85" width="13" height="13" rx="2" fill={CORAL} transform="rotate(45 20 91.5)" />
          <rect x="83.5" y="85" width="13" height="13" rx="2" fill={CORAL} transform="rotate(45 90 91.5)" />
          {/* Pen nib */}
          <path d="M60 50 L68 62 L60 74 L52 62Z" fill={CORAL} opacity="0.75" />
          <line x1="60" y1="50" x2="60" y2="40" stroke={CORAL} strokeWidth="1.8" />
          <circle cx="60" cy="37" r="3" fill={CORAL} opacity="0.5" />
        </svg>
      </motion.div>

      {/* Pencil — right side, big and prominent */}
      <motion.div
        className="absolute"
        style={{ right: "3%", top: "14%" }}
        animate={{ y: [0, 10, 0], rotate: [-18, -14, -18] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <svg width="44" height="200" viewBox="0 0 44 200" fill="none" opacity="0.80">
          {/* Body */}
          <rect x="12" y="14" width="20" height="130" rx="4" fill="#FFC947" />
          {/* Wood tone stripe */}
          <rect x="12" y="130" width="20" height="10" fill="#E8A020" />
          {/* Tip wood */}
          <path d="M12 140 L22 168 L32 140Z" fill="#D4A574" />
          {/* Lead */}
          <path d="M17 140 L22 168 L27 140Z" fill="#555" />
          {/* Eraser ferrule */}
          <rect x="12" y="8" width="20" height="8" rx="2" fill="#999" />
          {/* Eraser */}
          <rect x="12" y="2" width="20" height="8" rx="3" fill="#F2A1A1" />
          {/* Logo lines */}
          <line x1="12" y1="36" x2="32" y2="36" stroke="#E8A020" strokeWidth="1.8" />
          <line x1="12" y1="46" x2="32" y2="46" stroke="#E8A020" strokeWidth="1.8" />
        </svg>
      </motion.div>

      {/* Color swatches fan — bottom left */}
      <motion.div
        className="absolute"
        style={{ left: "-8px", bottom: "12%" }}
        animate={{ y: [0, -9, 0], rotate: [4, 1, 4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" opacity="0.80">
          {([
            [CORAL, -24],
            ["#FF9A6C", -10],
            ["#FFD166", 4],
            [CYAN, 18],
            ["#7B61FF", 32],
          ] as [string, number][]).map(([c, r], i) => (
            <rect key={i} x="34" y="10" width="26" height="64" rx="5" fill={c}
              transform={`rotate(${r} 47 100)`} opacity="0.9" />
          ))}
          <circle cx="47" cy="94" r="8" fill="#2A2A2A" />
          {/* Stylus */}
          <rect x="41" y="80" width="12" height="40" rx="3" fill="#222" transform="rotate(-15 47 100)" />
          <path d="M44 118 L47 128 L50 118Z" fill="#555" transform="rotate(-15 47 100)" />
        </svg>
      </motion.div>

      {/* Ruler — bottom right */}
      <motion.div
        className="absolute"
        style={{ right: "9%", bottom: "9%" }}
        animate={{ y: [0, -8, 0], rotate: [10, 13, 10] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
      >
        <svg width="160" height="36" viewBox="0 0 160 36" fill="none" opacity="0.60">
          <rect x="1" y="1" width="158" height="34" rx="4" fill="white" stroke={CYAN} strokeWidth="1.8" />
          {[12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 144].map((x, i) => (
            <line key={i} x1={x} y1="1" x2={x} y2={i % 2 === 0 ? 19 : 12} stroke={CYAN} strokeWidth="1.3" />
          ))}
          {[12, 36, 60, 84, 108, 132].map((x, i) => (
            <text key={i} x={x - 4} y="31" fill={CYAN} fontSize="8" fontFamily="monospace">{i + 1}</text>
          ))}
        </svg>
      </motion.div>

      {/* Dotted grid — top right */}
      <div
        className="absolute"
        style={{
          top: "6%", right: "18%",
          width: "140px", height: "140px",
          backgroundImage: `radial-gradient(${CYAN} 1.8px, transparent 1.8px)`,
          backgroundSize: "18px 18px",
          opacity: 0.18,
        }}
      />

      {/* Dotted grid — bottom left quadrant */}
      <div
        className="absolute"
        style={{
          bottom: "10%", left: "16%",
          width: "120px", height: "120px",
          backgroundImage: `radial-gradient(${CORAL} 1.6px, transparent 1.6px)`,
          backgroundSize: "18px 18px",
          opacity: 0.14,
        }}
      />

      {/* Cyan bezier arc — right mid */}
      <motion.div
        className="absolute"
        style={{ right: "6%", top: "44%" }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" opacity="0.35">
          <path d="M8 90 Q50 8 92 50" stroke={CYAN} strokeWidth="2.5" fill="none" strokeDasharray="7 5" />
          <circle cx="8" cy="90" r="5.5" fill="white" stroke={CYAN} strokeWidth="2" />
          <circle cx="92" cy="50" r="5.5" fill="white" stroke={CYAN} strokeWidth="2" />
          <circle cx="50" cy="8" r="4" fill={CYAN} opacity="0.5" />
        </svg>
      </motion.div>

      {/* Small cursor arrow */}
      <motion.div
        className="absolute"
        style={{ left: "13%", top: "44%" }}
        animate={{ x: [0, 7, 0], y: [0, 5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="26" height="32" viewBox="0 0 26 32" fill={CORAL} opacity="0.40">
          <path d="M2 2L2 24L8 18L12 26L15 25L11 17H21L2 2Z" />
        </svg>
      </motion.div>

      {/* Image card placeholder */}
      <motion.div
        className="absolute"
        style={{ right: "2%", bottom: "22%" }}
        animate={{ y: [0, -9, 0], rotate: [5, 7, 5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
      >
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" opacity="0.52">
          <rect x="1" y="1" width="66" height="66" rx="10" fill="white" stroke={CORAL} strokeWidth="1.8" />
          <rect x="8" y="8" width="52" height="33" rx="5" fill={`${CORAL}18`} />
          <path d="M8 33L23 21L33 31L46 16L60 33" stroke={CORAL} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23" cy="20" r="5" fill={`${CORAL}45`} />
          <rect x="8" y="45" width="52" height="7" rx="3" fill={`${CYAN}35`} />
          <rect x="8" y="55" width="34" height="7" rx="3" fill={`${CYAN}22`} />
        </svg>
      </motion.div>

      {/* Plus signs */}
      {([
        { top: "7%", left: "42%", col: CYAN, sz: 18 },
        { top: "5%", right: "9%",  col: CORAL, sz: 16 },
        { bottom: "16%", right: "26%", col: CYAN, sz: 14 },
        { bottom: "28%", left: "44%",  col: CORAL, sz: 12 },
      ] as Array<{ top?: string; bottom?: string; left?: string; right?: string; col: string; sz: number }>).map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: p.top, left: p.left, right: p.right, bottom: p.bottom }}
          animate={{ y: [0, -9, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.9 }}
        >
          <svg width={p.sz} height={p.sz} viewBox="0 0 18 18" fill={p.col}>
            <rect x="7" y="0" width="4" height="18" rx="2" />
            <rect x="0" y="7" width="18" height="4" rx="2" />
          </svg>
        </motion.div>
      ))}

      {/* Sparkle diamonds */}
      {([
        { top: "22%", left: "8%",  col: CORAL, d: 0 },
        { top: "52%", right: "4%", col: CYAN,  d: 1.4 },
        { bottom: "26%", left: "36%", col: CORAL, d: 2.2 },
        { top: "12%",    left: "27%", col: CYAN,  d: 0.7 },
      ] as Array<{ top?: string; bottom?: string; left?: string; right?: string; col: string; d: number }>).map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: p.top, left: p.left, right: p.right, bottom: p.bottom }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.22, 0.5, 0.22], rotate: [0, 30, 0] }}
          transition={{ duration: 3.8 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: p.d }}
        >
          <svg width="13" height="13" viewBox="0 0 20 20" fill={p.col}>
            <path d="M10 0L11.76 8.24L20 10L11.76 11.76L10 20L8.24 11.76L0 10L8.24 8.24Z" />
          </svg>
        </motion.div>
      ))}

      {/* Small open circle — top left area */}
      <motion.div
        className="absolute"
        style={{ left: "8%", top: "12%" }}
        animate={{ y: [0, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <circle cx="15" cy="15" r="13" stroke={CORAL} strokeWidth="1.8" opacity="0.28" />
        </svg>
      </motion.div>

      {/* Small open circle — right side */}
      <motion.div
        className="absolute"
        style={{ right: "14%", top: "7%" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke={CYAN} strokeWidth="1.8" opacity="0.30" />
        </svg>
      </motion.div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════════════════════ */
export default function Toolkit() {
  return (
    <section
      id="toolkit"
      className="relative section-pad px-6 md:px-12 overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      <SectionBackground />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          {/* Eyebrow — diamond ✦ MY ARSENAL ✦ */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <svg width="11" height="11" viewBox="0 0 10 10" fill={CORAL}><path d="M5 0L10 5L5 10L0 5Z" /></svg>
            <span
              className="font-raleway text-[11px] font-black uppercase tracking-[5px]"
              style={{ color: CORAL }}
            >
              My Arsenal
            </span>
            <svg width="11" height="11" viewBox="0 0 10 10" fill={CORAL}><path d="M5 0L10 5L5 10L0 5Z" /></svg>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway leading-tight"
          >
            <span className="text-black">Creative </span>
            <span className="gradient-text-cyan">Toolkit</span>
          </motion.h2>

          {/* Gradient underline */}
          <motion.div variants={fadeUp} className="flex justify-center mt-3 mb-5">
            <div
              className="h-[3.5px] w-20 rounded-full"
              style={{ background: `linear-gradient(90deg, ${CORAL}, ${CYAN})` }}
            />
          </motion.div>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            className="text-neutral-500 text-base md:text-lg max-w-xl mx-auto font-quicksand leading-relaxed"
          >
            The software, tools, and AI that power my creative process —
            <br className="hidden md:inline" /> from first concept to final pixel.
          </motion.p>
        </motion.div>

        {/* ── 2×2 Category Grid ──
            Desktop layout:
              [Design    ] [AI Tools]
              [Motion    ] [3D      ]
            Mobile: stacked
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

          {/* Row 1 */}
          <CategoryCard data={CATEGORIES[0]} delay={0.1} />
          <CategoryCard data={CATEGORIES[1]} delay={0.2} />

          {/* Row 2 */}
          <CategoryCard data={CATEGORIES[2]} delay={0.3} />
          <CategoryCard data={CATEGORIES[3]} delay={0.4} />

        </div>
      </div>
    </section>
  );
}
