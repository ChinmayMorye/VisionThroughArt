"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import BlobBackground from "@/components/ui/BlobBackground";
import RippleButton from "@/components/ui/RippleButton";
import { staggerContainer, fadeUp, fadeRight, scaleIn } from "@/lib/animations";

// Animated creative workspace illustration using SVG
function CreativeWorkspace() {
  return (
    <motion.div
      className="relative w-full max-w-[520px] mx-auto"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      {/* Main workspace SVG illustration */}
      <svg
        viewBox="0 0 520 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl"
      >
        {/* Desk surface */}
        <ellipse cx="260" cy="400" rx="230" ry="30" fill="#F5F0EB" />
        <rect x="50" y="380" width="420" height="20" rx="10" fill="#EDE8E2" />

        {/* Laptop body */}
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="120" y="200" width="230" height="160" rx="12" fill="#2D2D2D" />
          <rect x="126" y="206" width="218" height="148" rx="8" fill="#1A1A1A" />
          {/* Screen content */}
          <rect x="134" y="214" width="202" height="120" rx="6" fill="#0F172A" />
          {/* Code lines on screen */}
          {[0,1,2,3,4].map((i) => (
            <rect
              key={i}
              x={142 + (i % 2) * 20}
              y={224 + i * 20}
              width={70 + (i * 15) % 60}
              height="6"
              rx="3"
              fill={i % 3 === 0 ? "#F26953" : i % 3 === 1 ? "#0BBDC6" : "#4ADE80"}
              opacity="0.8"
            />
          ))}
          {/* Figma-like design on screen */}
          <circle cx="235" cy="270" r="25" fill="#F26953" opacity="0.3" />
          <rect x="215" y="250" width="40" height="40" rx="4" fill="none" stroke="#0BBDC6" strokeWidth="2" />
          {/* Laptop hinge */}
          <rect x="155" y="360" width="160" height="12" rx="6" fill="#3D3D3D" />
          <rect x="185" y="364" width="100" height="4" rx="2" fill="#555" />
          {/* Trackpad */}
          <rect x="205" y="340" width="60" height="15" rx="4" fill="#3D3D3D" />
          {/* Camera */}
          <circle cx="235" cy="211" r="3" fill="#0BBDC6" />
        </motion.g>

        {/* iPad/Tablet */}
        <motion.g
          animate={{ rotate: [-2, 2, -2], y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ transformOrigin: "380px 300px" }}
        >
          <rect x="340" y="220" width="95" height="130" rx="12" fill="#E8E8E8" />
          <rect x="346" y="228" width="83" height="106" rx="6" fill="#F8FAFC" />
          {/* iPad screen - drawing app */}
          <circle cx="387" cy="270" r="30" fill="#FEF3C7" opacity="0.8" />
          <path d="M370 270 Q387 245 404 270 Q387 295 370 270Z" fill="#F26953" opacity="0.7" />
          <circle cx="387" cy="281" r="4" fill="#2D2D2D" />
          {/* Home button */}
          <circle cx="387" cy="342" r="7" fill="#CCC" />
          <circle cx="387" cy="342" r="4" fill="#DDD" />
        </motion.g>

        {/* Sketchbook */}
        <motion.g
          animate={{ rotate: [3, -1, 3], y: [0, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          style={{ transformOrigin: "130px 340px" }}
        >
          <rect x="65" y="290" width="130" height="100" rx="4" fill="#FFF9F0" stroke="#F26953" strokeWidth="2" />
          {/* Spiral binding */}
          {[0,1,2,3,4,5].map((i) => (
            <circle key={i} cx="65" cy={300 + i * 16} r="5" fill="none" stroke="#CCC" strokeWidth="1.5" />
          ))}
          {/* Sketch lines */}
          <path d="M85 310 Q110 300 135 315 Q155 325 170 310" stroke="#2D2D2D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <ellipse cx="120" cy="340" rx="28" ry="20" fill="none" stroke="#F26953" strokeWidth="1.5" />
          <path d="M85 360 Q120 350 165 360" stroke="#0BBDC6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Stars / doodles */}
          <text x="150" y="375" fontSize="14" fill="#F26953" fontFamily="serif">✦</text>
          <text x="90" y="372" fontSize="10" fill="#0BBDC6" fontFamily="serif">✦</text>
        </motion.g>

        {/* Coffee mug */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <ellipse cx="430" cy="355" rx="22" ry="8" fill="#C8845A" />
          <rect x="408" y="325" width="44" height="32" rx="4" fill="#D2956A" />
          <ellipse cx="430" cy="325" rx="22" ry="8" fill="#C8845A" />
          <ellipse cx="430" cy="325" rx="18" ry="6" fill="#7B3F1A" />
          {/* Coffee steam */}
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M${420 + i * 7} 318 Q${422 + i * 7} 308 ${420 + i * 7} 298`}
              stroke="#C8845A"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              animate={{ opacity: [0, 0.8, 0], y: [0, -10, -20] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          {/* Handle */}
          <path d="M452 330 Q468 338 452 348" stroke="#B87450" strokeWidth="3" fill="none" strokeLinecap="round" />
        </motion.g>

        {/* Plant / succulent */}
        <motion.g
          animate={{ rotate: [-1, 2, -1], y: [0, -3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          style={{ transformOrigin: "78px 370px" }}
        >
          <rect x="58" y="360" width="40" height="25" rx="4" fill="#D4A373" />
          {/* Leaves */}
          <ellipse cx="78" cy="350" rx="10" ry="18" fill="#4ADE80" />
          <ellipse cx="65" cy="355" rx="8" ry="14" fill="#22C55E" transform="rotate(-20 65 355)" />
          <ellipse cx="91" cy="355" rx="8" ry="14" fill="#16A34A" transform="rotate(20 91 355)" />
          <ellipse cx="78" cy="340" rx="7" ry="12" fill="#4ADE80" />
        </motion.g>

        {/* Sticky notes */}
        <motion.g
          animate={{ rotate: [-3, 1, -3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "460px 230px" }}
        >
          <rect x="440" y="200" width="55" height="55" rx="2" fill="#FDE68A" />
          <text x="448" y="222" fontSize="8" fill="#92400E" fontFamily="sans-serif" fontWeight="600">IDEAS</text>
          <line x1="448" y1="232" x2="488" y2="232" stroke="#92400E" strokeWidth="1" opacity="0.5" />
          <line x1="448" y1="242" x2="480" y2="242" stroke="#92400E" strokeWidth="1" opacity="0.5" />
          <text x="452" y="246" fontSize="12" fill="#F26953">★</text>
        </motion.g>
        <motion.g
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ transformOrigin: "410px 195px" }}
        >
          <rect x="388" y="168" width="45" height="45" rx="2" fill="#A7F3D0" />
          <text x="396" y="188" fontSize="7" fill="#065F46" fontFamily="sans-serif" fontWeight="600">TODO</text>
          <line x1="396" y1="197" x2="426" y2="197" stroke="#065F46" strokeWidth="1" opacity="0.5" />
          <line x1="396" y1="205" x2="420" y2="205" stroke="#065F46" strokeWidth="1" opacity="0.5" />
        </motion.g>

        {/* Floating icons */}
        <motion.g
          animate={{ y: [-8, 0, -8], rotate: [0, 360] }}
          transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 8, repeat: Infinity, ease: "linear" } }}
        >
          <circle cx="85" cy="200" r="22" fill="#F26953" opacity="0.15" />
          <text x="74" y="208" fontSize="22" fill="#F26953">✦</text>
        </motion.g>

        <motion.g
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <circle cx="460" cy="160" r="18" fill="#0BBDC6" opacity="0.15" />
          <text x="450" y="167" fontSize="18" fill="#0BBDC6">◆</text>
        </motion.g>

        <motion.g
          animate={{ y: [-5, 5, -5], x: [-3, 3, -3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <circle cx="310" cy="165" r="16" fill="#A855F7" opacity="0.15" />
          <text x="302" y="172" fontSize="16" fill="#A855F7">🎨</text>
        </motion.g>

        {/* Color palette dots */}
        {["#F26953","#0BBDC6","#A855F7","#F59E0B","#10B981"].map((color, i) => (
          <motion.circle
            key={i}
            cx={165 + i * 22}
            cy="400"
            r="8"
            fill={color}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
          />
        ))}
      </svg>

      {/* Floating badges around the illustration */}
      <motion.div
        className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-2 flex items-center gap-2 border border-gray-100"
        animate={{ y: [-6, 0, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xl">✨</span>
        <span className="text-xs font-bold text-gray-700">Creative Mind</span>
      </motion.div>

      <motion.div
        className="absolute -bottom-4 -right-4 bg-coral-500 text-white rounded-2xl shadow-xl px-4 py-2 flex items-center gap-2"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <span className="text-xl">🎨</span>
        <span className="text-xs font-bold">3+ Years Exp.</span>
      </motion.div>

      <motion.div
        className="absolute top-1/2 -right-8 bg-cyan-500 text-white rounded-xl shadow-xl px-3 py-1.5 text-xs font-bold"
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      >
        BFA Graduate 🎓
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-6 md:px-12"
    >
      <BlobBackground variant="hero" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-coral-50 border border-coral-200 text-coral-600 rounded-full px-4 py-1.5 text-sm font-semibold"
          >
            <Sparkles size={14} />
            Graphic Designer & Illustrator
          </motion.div>

          {/* Main heading */}
          <motion.div variants={fadeUp} className="space-y-2">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black font-raleway leading-[0.9] tracking-tight text-black">
              I&apos;m{" "}
              <span className="relative inline-block">
                <span className="gradient-text-coral">Drushti</span>
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-coral-500 to-cyan-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                />
              </span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.div variants={fadeUp} className="space-y-1">
            <p className="text-xl md:text-2xl text-gray-700 font-medium leading-snug font-quicksand">
              the design girlie who turns
            </p>
            <p className="text-2xl md:text-3xl font-bold text-black font-raleway">
              &ldquo;just an idea&rdquo;
            </p>
            <p className="text-xl md:text-2xl text-gray-700 font-medium leading-snug font-quicksand">
              into
            </p>
            <p className="text-2xl md:text-3xl font-bold text-coral-500 font-raleway">
              &ldquo;damn, this looks good.&rdquo;
            </p>
            <p className="text-lg text-gray-500 font-quicksand pt-1">
              Designs with vibe, depth, and a dash of delulu?{" "}
              <span className="gradient-text-cyan font-bold">Always.</span>
            </p>
          </motion.div>

          {/* Tags */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {["Branding", "Illustration", "Ad Campaigns", "Digital Creatives", "Concept Art"].map(
              (tag) => (
                <span
                  key={tag}
                  className="bg-black text-white text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              )
            )}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
            <RippleButton
              variant="coral"
              size="lg"
              id="hero-view-work-btn"
              onClick={() => handleNav("#works")}
            >
              View My Work →
            </RippleButton>
            <RippleButton
              variant="outline"
              size="lg"
              id="hero-hire-btn"
              onClick={() => handleNav("#contact")}
            >
              Hire Me ✨
            </RippleButton>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="flex gap-8 pt-4 border-t border-gray-100 w-full"
          >
            {[
              { number: "50+", label: "Projects" },
              { number: "15+", label: "Brands" },
              { number: "3+", label: "Years" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-black font-raleway gradient-text-coral">{stat.number}</p>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Illustration */}
        <div className="flex items-center justify-center">
          <CreativeWorkspace />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs font-semibold uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
