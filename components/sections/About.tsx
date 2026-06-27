"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { staggerContainer, fadeUp, fadeLeft, fadeRight, scaleIn } from "@/lib/animations";
import BlobBackground from "@/components/ui/BlobBackground";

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

const stats = [
  { label: "Projects Completed", value: "50+", color: "bg-coral-500" },
  { label: "Happy Clients", value: "15+", color: "bg-cyan-500" },
  { label: "Years Experience", value: "3+", color: "bg-purple-500" },
  { label: "Awards & Recognition", value: "5+", color: "bg-amber-500" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative section-pad px-6 md:px-12 overflow-hidden bg-white"
    >
      <BlobBackground variant="section" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            The Person Behind The Pixels
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-black font-raleway leading-none text-black"
          >
            Who Am I?{" "}
            <span className="gradient-text-coral block md:inline">A Designer.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-2xl md:text-3xl font-bold text-gray-400 mt-4 font-raleway"
          >
            What Do I Want?{" "}
            <span className="gradient-text-cyan">Good Coffee. ☕</span>
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Profile image area */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex flex-col items-center"
          >
            {/* Profile image placeholder with stylized design */}
            <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
              {/* Decorative rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-coral-200"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border-2 border-dashed border-cyan-200"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />

              {/* Profile image circle */}
              <div className="absolute inset-8 rounded-full overflow-hidden bg-gradient-to-br from-coral-100 to-cyan-100 flex items-center justify-center shadow-2xl">
                <div className="relative w-full h-full bg-gradient-to-br from-coral-200 via-pink-100 to-cyan-200 flex items-center justify-center">
                  {/* Stylized avatar illustration */}
                  <svg viewBox="0 0 200 220" className="w-full h-full" fill="none">
                    {/* Background gradient */}
                    <defs>
                      <linearGradient id="avatarBg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FEE2DA" />
                        <stop offset="100%" stopColor="#E0F9FA" />
                      </linearGradient>
                    </defs>
                    <rect width="200" height="220" fill="url(#avatarBg)" />
                    {/* Body/torso */}
                    <ellipse cx="100" cy="200" rx="55" ry="40" fill="#F26953" />
                    {/* Neck */}
                    <rect x="88" y="155" width="24" height="25" rx="4" fill="#FDDBB4" />
                    {/* Head */}
                    <ellipse cx="100" cy="145" rx="38" ry="42" fill="#FDDBB4" />
                    {/* Hair */}
                    <ellipse cx="100" cy="118" rx="40" ry="22" fill="#3D1F00" />
                    <path d="M62 130 Q55 160 65 180" stroke="#3D1F00" strokeWidth="12" strokeLinecap="round" fill="none" />
                    <path d="M138 130 Q145 160 135 180" stroke="#3D1F00" strokeWidth="12" strokeLinecap="round" fill="none" />
                    {/* Eyes */}
                    <ellipse cx="87" cy="148" rx="6" ry="7" fill="#3D1F00" />
                    <ellipse cx="113" cy="148" rx="6" ry="7" fill="#3D1F00" />
                    <circle cx="90" cy="146" r="2" fill="white" />
                    <circle cx="116" cy="146" r="2" fill="white" />
                    {/* Eyebrows */}
                    <path d="M80 140 Q87 137 94 140" stroke="#3D1F00" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <path d="M106 140 Q113 137 120 140" stroke="#3D1F00" strokeWidth="2" strokeLinecap="round" fill="none" />
                    {/* Smile */}
                    <path d="M89 163 Q100 172 111 163" stroke="#D4836A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    {/* Blush */}
                    <ellipse cx="78" cy="160" rx="9" ry="5" fill="#F26953" opacity="0.3" />
                    <ellipse cx="122" cy="160" rx="9" ry="5" fill="#F26953" opacity="0.3" />
                    {/* Art tools in hand */}
                    <rect x="55" y="178" width="4" height="35" rx="2" fill="#F26953" transform="rotate(-15 55 178)" />
                    <rect x="53" y="175" width="8" height="6" rx="1" fill="#2D2D2D" transform="rotate(-15 53 175)" />
                  </svg>
                </div>
              </div>

              {/* Floating emoji badges */}
              <motion.div
                className="absolute top-2 right-0 bg-white rounded-xl shadow-lg p-2 text-xl"
                animate={{ y: [-4, 4, -4], rotate: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                🎨
              </motion.div>
              <motion.div
                className="absolute bottom-4 left-0 bg-white rounded-xl shadow-lg p-2 text-xl"
                animate={{ y: [4, -4, 4], rotate: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                ✏️
              </motion.div>
            </div>

            {/* Signature */}
            <motion.div
              className="mt-8 flex flex-col items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <SignatureSVG />
              <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase">Drushti Morye</p>
            </motion.div>

            {/* Experience badge */}
            <motion.div
              className="mt-6 bg-gradient-to-br from-coral-500 to-coral-600 text-white rounded-2xl p-4 text-center shadow-xl shadow-coral-500/30"
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-3xl font-black font-raleway">3+</p>
              <p className="text-xs font-semibold uppercase tracking-wider opacity-90">Years of Design</p>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {/* Quote */}
            <motion.div
              variants={fadeUp}
              className="relative bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-3xl p-8 shadow-sm"
            >
              <Quote className="text-coral-200 absolute top-6 left-6" size={32} />
              <p className="text-gray-700 text-lg leading-relaxed pl-8 font-quicksand italic">
                Design is not just what it looks like — design is how it{" "}
                <span className="text-coral-500 font-bold not-italic">feels.</span>
              </p>
            </motion.div>

            {/* Bio */}
            <motion.div variants={fadeUp} className="space-y-4">
              <p className="text-gray-700 text-lg leading-relaxed font-quicksand">
                Hi, I&apos;m <span className="font-bold text-black">Drushti Morye</span> — a BFA Applied Art graduate
                with a passion for turning ideas into memorable designs. I create everything from digital branding
                and illustrations to packaging, murals, and handcrafted artwork.
              </p>
              <p className="text-gray-600 leading-relaxed font-quicksand">
                I&apos;m naturally curious, detail-focused, and love experimenting with different styles.
                By combining creativity, strategy, and a user-first mindset, I design visuals that
                <span className="font-bold text-coral-500"> tell stories</span>,
                <span className="font-bold text-cyan-500"> spark emotions</span>, and
                <span className="font-bold text-purple-500"> help brands stand out</span>.
              </p>
            </motion.div>

            {/* Skills tags */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
              {[
                "Branding", "Typography", "Illustration", "UI Design",
                "Packaging", "Art Direction", "Visual Storytelling",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-white border border-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full hover:border-coral-400 hover:text-coral-500 transition-all duration-200 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* Stats grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300"
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <p className={`text-3xl font-black font-raleway gradient-text-coral`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 font-semibold mt-1 leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
