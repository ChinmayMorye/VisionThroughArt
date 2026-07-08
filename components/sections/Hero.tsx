"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, Sparkles, Image as ImageIcon } from "lucide-react";
import BlobBackground from "@/components/ui/BlobBackground";
import RippleButton from "@/components/ui/RippleButton";
import { staggerContainer, fadeUp, fadeRight, scaleIn } from "@/lib/animations";

// Magnetic Hover Wrapper Component for CTA Buttons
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
  
  // Motion values for magnetic displacement
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring configuration
  const springConfig = { damping: 15, stiffness: 150, mass: 0.15 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = ref.current;
    if (!button) return;
    
    const { left, top, width, height } = button.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull (displace max 12px)
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Define shadow and glow styling based on variant
  const baseStyle = "relative px-8 py-3.5 rounded-full font-bold font-raleway transition-all duration-300 inline-flex items-center justify-center gap-2 select-none cursor-pointer outline-none border-2 text-base md:text-lg";
  
  const variantStyles = {
    primary: "bg-coral-500 text-white border-transparent shadow-[0_8px_25px_rgba(242,105,83,0.2)] hover:shadow-[0_15px_35px_rgba(242,105,83,0.45)] hover:bg-coral-600",
    secondary: "bg-white text-gray-800 border-gray-200 shadow-[0_8px_25px_rgba(0,0,0,0.03)] hover:border-cyan-500 hover:text-cyan-600 hover:shadow-[0_15px_30px_rgba(11,189,196,0.22)]",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      id={id}
      style={{ x: springX, y: springY }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.96 }}
      className={`${baseStyle} ${variantStyles[variant]} ${className || ""}`}
    >
      {children}
    </motion.button>
  );
}

// Premium animated creative workspace container using character illustration
function CreativeWorkspace() {
  return (
    <motion.div
      className="relative w-full max-w-[540px] mx-auto flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      {/* Outer Ambient Glow Blob */}
      <div className="absolute -inset-4 bg-gradient-to-r from-coral-200/20 to-cyan-200/20 rounded-[32px] blur-2xl opacity-75 pointer-events-none" />

      {/* Main glass card frame */}
      <motion.div
        className="relative overflow-hidden rounded-[28px] border-4 border-white bg-white/70 backdrop-blur-md shadow-[0_32px_64px_rgba(0,0,0,0.06)] p-2.5 md:p-3.5"
        whileHover={{ 
          y: -8,
          boxShadow: "0 40px 80px rgba(242,105,83,0.12)",
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } 
        }}
      >
        <div className="w-full aspect-[1024/764] rounded-[20px] bg-gray-50/50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-3 p-6 text-gray-400">
          <ImageIcon size={36} className="stroke-1.5 text-gray-400" />
          <span className="text-sm font-semibold font-quicksand">Image Placeholder</span>
        </div>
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

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-8"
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
          <motion.div variants={fadeUp} className="space-y-2">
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
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5">
            {["Branding", "Illustration", "Ad Campaigns", "Digital Creatives", "Concept Art"].map(
              (tag) => (
                <span
                  key={tag}
                  className="border border-gray-200 text-gray-600 bg-gray-50/30 hover:border-coral-300 hover:text-coral-500 hover:bg-coral-50/20 transition-all duration-300 text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-default select-none"
                >
                  {tag}
                </span>
              )
            )}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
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

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="flex gap-8 pt-4 border-t border-gray-100 w-full"
          >
            {[
              { number: "50+", label: "Projects" },
              { number: "15+", label: "Brands" },
              { number: "2+", label: "Years" },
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
