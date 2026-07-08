"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  { label: "Behance", href: "https://www.behance.net/VisionThroughArt", icon: null, text: "Be" },
  { label: "Instagram", href: "https://instagram.com/drushtimorye", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/drushtimorye", icon: LinkedinIcon },
  { label: "Email", href: "mailto:drushtimorye@gmail.com", icon: Mail },
];

function FooterLogoCenterpiece() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth magnetic/parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring settings for Apple/Stripe-like smooth lag-free easing
  const springConfig = { damping: 22, stiffness: 180, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  
  // Parallax rotation transformations
  const rotateX = useTransform(smoothY, [-20, 20], [10, -10]);
  const rotateY = useTransform(smoothX, [-20, 20], [-10, 10]);

  // Is mouse hovering
  const [isHovered, setIsHovered] = useState(false);

  // Sparkles/Particles generation - static coordinates to avoid hydration issues
  const sparkles = [
    { id: 1, top: "12%", left: "22%", delay: 0.2, scale: 0.9 },
    { id: 2, top: "22%", right: "18%", delay: 1.5, scale: 1.1 },
    { id: 3, top: "72%", left: "14%", delay: 0.8, scale: 1.0 },
    { id: 4, top: "82%", right: "22%", delay: 2.2, scale: 0.8 },
    { id: 5, top: "42%", left: "82%", delay: 1.1, scale: 1.0 },
    { id: 6, top: "58%", left: "20%", delay: 2.9, scale: 0.7 },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    // Calculate cursor distance from centerpiece center
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Cap displacement to +/- 22px
    const maxDisplacement = 22;
    const factor = 0.12;
    const dx = Math.min(Math.max(distanceX * factor, -maxDisplacement), maxDisplacement);
    const dy = Math.min(Math.max(distanceY * factor, -maxDisplacement), maxDisplacement);
    
    mouseX.set(dx);
    mouseY.set(dy);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center pt-8 pb-10 select-none group cursor-pointer w-full max-w-lg mx-auto overflow-visible"
    >
      {/* 1. LAYERED LIGHTING & GLOW HALOS */}
      {/* Outer Cyan Ambient Glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
        animate={{
          scale: isHovered ? 1.25 : 1.0,
          opacity: isHovered ? 0.85 : 0.6,
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      {/* Inner Coral Volumetric Glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-coral-500/15 blur-[80px] pointer-events-none"
        animate={{
          scale: isHovered ? 1.3 : 1.0,
          opacity: isHovered ? 0.9 : 0.75,
        }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
      />
      {/* Bright Core Bloom */}
      <motion.div
        className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-cyan-400/20 to-coral-400/20 blur-xl pointer-events-none"
        animate={{
          scale: isHovered ? 1.2 : 1.0,
          opacity: isHovered ? 1.0 : 0.8,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      {/* 2. DECORATIVE ELEMENT RINGS */}
      {/* Outer Dashed Orbit Path */}
      <motion.div
        className="absolute w-72 h-72 rounded-full border border-dashed border-cyan-500/20 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      {/* Inner Double Thin Orbit Ring */}
      <motion.div
        className="absolute w-60 h-60 rounded-full border-2 border-double border-coral-500/15 pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* SVG Light Arc Accent */}
      <svg className="absolute w-80 h-80 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-500" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0BBDC6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F26953" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 20,100 A 80,80 0 0,1 180,100"
          fill="none"
          stroke="url(#arcGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {/* 3. PARTICLES & SPARKS */}
      {sparkles.map((sp) => (
        <motion.div
          key={sp.id}
          className="absolute w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] pointer-events-none"
          style={{
            top: sp.top,
            left: sp.left,
            right: sp.right,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.2, 0.95, 0.2],
            scale: [0.8 * sp.scale, 1.3 * sp.scale, 0.8 * sp.scale],
          }}
          transition={{
            duration: 4 + sp.id % 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: sp.delay,
          }}
        />
      ))}
      {/* Tiny colorful floating accent dots */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-coral-500/80 shadow-[0_0_6px_#F26953] pointer-events-none"
        animate={{
          x: [0, 15, -15, 0],
          y: [0, -25, -50, 0],
          opacity: [0, 0.8, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ left: "28%", top: "55%" }}
      />
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-cyan-500/80 shadow-[0_0_6px_#0BBDC6] pointer-events-none"
        animate={{
          x: [0, -20, 20, 0],
          y: [0, -30, -60, 0],
          opacity: [0, 0.7, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        style={{ right: "32%", top: "65%" }}
      />

      {/* 4. LOGO IMAGE WRAPPER WITH COMPREHENSIVE MOTION */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          y: isHovered ? [0, -3, 0] : [0, -8, 0],
        }}
        transition={{
          y: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
        className="relative z-10 w-44 h-44 md:w-52 md:h-52 flex items-center justify-center"
      >
        {/* Shadow Depth */}
        <div className="absolute w-32 h-32 md:w-36 md:h-36 rounded-full bg-black/60 filter blur-xl translate-y-6 pointer-events-none group-hover:blur-2xl transition-all duration-500" />

        {/* Breathing Inner Container */}
        <motion.div
          animate={{
            scale: isHovered ? 1.06 : [1, 1.02, 1],
            rotate: isHovered ? 2.5 : 0,
          }}
          transition={{
            scale: {
              duration: 5,
              repeat: isHovered ? 0 : Infinity,
              ease: "easeInOut",
            },
            rotate: { type: "spring", stiffness: 100, damping: 10 }
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <div 
            style={{ clipPath: "inset(0 0 27% 0)" }}
            className="w-full h-full relative"
          >
            <Image
              src="/vta-logo.png"
              alt="Vision Through Art Logo Mark"
              fill
              priority
              className="object-contain select-none pointer-events-none"
            />
          </div>

          {/* Light Sweeping Highlight */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full mix-blend-overlay">
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                repeatDelay: 5,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* 5. TYPOGRAPHY & BRAND PRESENTATION LAYER */}
      <div className="relative z-10 mt-6 text-center">
        {/* Main Title */}
        <motion.h3
          animate={{
            color: isHovered ? "#0BBDC6" : "#ffffff",
          }}
          transition={{ duration: 0.3 }}
          className="font-raleway font-extrabold text-[22px] md:text-[25px] tracking-[0.25em] text-white select-none uppercase transition-colors"
        >
          Vision Through Art
        </motion.h3>

        {/* Sub Tagline */}
        <p className="font-quicksand font-semibold text-[10px] md:text-[11px] tracking-[0.35em] text-white/40 select-none uppercase mt-3 pl-[0.35em]">
          Imagine &bull; Create &bull; Inspire
        </p>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-coral-500/50 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 blob-1 bg-coral-900/20 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 blob-2 bg-cyan-900/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          {/* Logo Centerpiece */}
          <motion.div variants={fadeUp} className="w-full mb-10 select-none">
            <FooterLogoCenterpiece />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="text-white/90 text-lg md:text-xl font-medium tracking-wide max-w-md leading-relaxed font-quicksand"
          >
            Thank you for scrolling. ✨
            <span className="text-white/50 text-sm mt-3 block font-normal tracking-normal">
              Made with imagination, coffee and Ctrl + Z.
            </span>
          </motion.p>

          {/* Social Links */}
          <motion.div variants={fadeUp} className="flex items-center gap-6 mt-10 mb-12">
            {socialLinks.map((social) => {
              const isCoral = social.label === "Instagram" || social.label === "Email";
              const accentColor = isCoral ? "#F26953" : "#0BBDC6";
              const glowColor = isCoral ? "rgba(242, 105, 83, 0.4)" : "rgba(11, 189, 198, 0.4)";
              const bgHover = isCoral ? "rgba(242, 105, 83, 0.08)" : "rgba(11, 189, 198, 0.08)";
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 transition-colors duration-300 text-sm font-bold"
                  whileHover={{
                    y: -6,
                    scale: 1.05,
                    color: accentColor,
                    borderColor: accentColor,
                    boxShadow: `0 0 20px ${glowColor}`,
                    backgroundColor: bgHover,
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  {social.icon ? (
                    <social.icon size={20} />
                  ) : (
                    <span className="font-extrabold tracking-tighter text-[15px]">{social.text}</span>
                  )}
                </motion.a>
              );
            })}
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"
          />

          {/* Copyright */}
          <motion.p
            variants={fadeUp}
            className="text-white/35 text-xs md:text-sm font-light tracking-wider font-quicksand"
          >
            © 2026 Drushti Morye. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}


