"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Sparkles, Pencil, MousePointer } from "lucide-react";
import { staggerContainer, fadeUp, fadeLeft } from "@/lib/animations";

function SignatureSVG() {
  return (
    <svg viewBox="0 0 200 60" className="w-40 h-16 text-coral-500" fill="none">
      <motion.path
        d="M10 45 Q20 15 35 30 Q50 45 60 20 Q70 5 80 25 Q90 45 100 30 Q110 15 125 35 Q140 50 155 25 Q165 10 180 30 Q190 42 195 40"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
      />
      <motion.path
        d="M10 50 Q100 48 195 50"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut", delay: 2.2 }}
      />
    </svg>
  );
}

export default function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="relative section-pad px-6 md:px-12 overflow-hidden bg-white scroll-mt-24"
    >
      {/* Background Geometric Accents */}
      
      {/* Dotted Grid */}
      <div className="absolute top-20 left-12 w-48 h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#0BBDC6 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute bottom-20 right-12 w-48 h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#F26953 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Outlined Circles */}
      <motion.div
        className="absolute top-1/4 left-1/3 w-16 h-16 rounded-full border border-dashed border-gray-200 pointer-events-none"
        animate={{ y: [0, -12, 0], rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-24 h-24 rounded-full border border-gray-200 pointer-events-none"
        animate={{ y: [0, 15, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Transparent Outlined Triangle */}
      <motion.div
        className="absolute top-12 right-20 w-16 h-16 pointer-events-none opacity-25"
        animate={{ rotate: 360, y: [0, -8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-black stroke-1">
          <polygon points="50,15 90,85 10,85" />
        </svg>
      </motion.div>

      {/* Abstract Lines / Bezier Curve */}
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-32 h-16 pointer-events-none opacity-15"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 40" className="w-full h-full stroke-coral-500 fill-none" strokeWidth="1.5">
          <path d="M0,20 C30,0 70,40 100,20" />
        </svg>
      </motion.div>

      {/* Soft Cyan Glow Blobs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-100/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-coral-100/5 rounded-full blur-3xl pointer-events-none" />

      {/* Tiny Coral & Cyan Accents (Floating Sparkles, Cursor, Pencil) */}
      <motion.div
        className="absolute top-1/3 left-12 text-coral-400 opacity-35 pointer-events-none"
        animate={{ y: [-10, 10, -10], rotate: 15 }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={24} />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 right-16 text-cyan-400 opacity-30 pointer-events-none"
        animate={{ x: [-8, 8, -8], y: [-8, 8, -8], rotate: -15 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Pencil size={20} />
      </motion.div>

      <motion.div
        className="absolute top-16 left-1/2 text-gray-300 opacity-25 pointer-events-none"
        animate={{ x: [0, 12, 0], y: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer size={22} className="rotate-[75deg]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Photo Area */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex flex-col items-center justify-center lg:sticky lg:top-24"
          >
            {/* Circular Photo Frame Container */}
            <motion.div 
              className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[350px] lg:h-[350px] flex items-center justify-center"
              whileHover={{ scale: 1.03 }}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Double outlines with floating rotation */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-coral-500/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-3 rounded-full border-2 border-cyan-500/30"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Photo circle frame */}
              <div className="absolute inset-6 rounded-full overflow-hidden bg-white shadow-[0_15px_45px_rgba(0,0,0,0.08)] border-4 border-white">
                <Image
                  src="/drushti-photo.jpg"
                  alt="Drushti Morye"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  onError={() => setImageError(true)}
                  style={{ display: imageError ? 'none' : 'block' }}
                />
                
                {imageError && (
                  <div className="absolute inset-0 bg-gradient-to-br from-coral-50 via-white to-cyan-50 flex flex-col items-center justify-center text-center p-6 select-none">
                    <span className="text-6xl font-black font-raleway tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-coral-500 to-cyan-500">DM</span>
                    <span className="text-xs font-bold font-raleway text-gray-400 mt-2 uppercase tracking-widest">Vision Through Art</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Signature */}
            <motion.div
              className="mt-8 flex flex-col items-center gap-1.5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <SignatureSVG />
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Drushti Morye</p>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-8 md:gap-10"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 text-center lg:text-left">
              <span className="text-coral-500 font-bold text-xs uppercase tracking-[4px] leading-none">
                THE PERSON BEHIND THE PIXELS
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-raleway leading-tight text-black">
                Who Am I? <span className="text-coral-500 block sm:inline">A Designer.</span>
              </h2>
              <h3 className="text-xl md:text-2xl font-bold font-raleway text-gray-500">
                What Do I Want? <span className="text-cyan-500">Good Coffee. ☕</span>
              </h3>
            </div>

            {/* Glass Quote Card */}
            <motion.div
              variants={fadeUp}
              className="relative bg-white/80 backdrop-blur-md border border-cyan-100 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(11,189,196,0.06)] overflow-hidden"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-cyan-100/30 blur-xl pointer-events-none" />
              
              <div className="flex gap-4 items-start">
                <Quote className="text-cyan-500 shrink-0 mt-1" size={24} />
                <p className="text-gray-700 text-base md:text-lg leading-relaxed font-quicksand italic">
                  Design is not just what it looks like — design is how it <span className="font-bold text-black not-italic">feels.</span>
                </p>
              </div>
            </motion.div>

            {/* Bio with Highlights */}
            <motion.div 
              variants={fadeUp} 
              className="text-gray-700 text-lg leading-relaxed font-quicksand space-y-6 max-w-2xl text-center lg:text-left"
            >
              <p>
                Hi, I'm <span className="font-bold text-black">Drushti Morye</span> — a BFA Applied Art graduate 
                with a passion for turning ideas into memorable designs. I create everything from digital 
                <span className="font-bold text-coral-500"> Branding </span> and 
                <span className="font-bold text-cyan-500"> Illustration </span> to packaging, murals, and handcrafted artwork.
              </p>
              <p>
                I'm naturally curious, detail-focused, and love experimenting with different styles. 
                By combining creativity, strategy, and a user-first mindset, I design visuals that excel in 
                <span className="font-bold text-coral-500"> Visual Storytelling</span>, 
                <span className="font-bold text-cyan-500"> Spark Emotions</span>, and help brands 
                <span className="font-bold text-coral-500"> Stand Out</span>.
              </p>
            </motion.div>

            {/* Skill Tags */}
            <motion.div 
              variants={staggerContainer}
              className="flex flex-wrap gap-3 pt-4 justify-center lg:justify-start"
            >
              {[
                "Branding", "Typography", "Illustration", "UI Design", 
                "Packaging", "Creative Direction", "Visual Storytelling"
              ].map((skill) => (
                <motion.span
                  key={skill}
                  variants={fadeUp}
                  className="bg-white border-2 border-black text-black text-xs md:text-sm font-black px-5 py-2.5 rounded-full hover:bg-coral-500 hover:text-white hover:border-coral-500 transition-all duration-300 shadow-sm cursor-default select-none inline-block"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
