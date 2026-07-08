"use client";

import { motion } from "framer-motion";
import {
  Lightbulb, BookOpen, Focus, Zap, Users, Clock, Target, Shield,
} from "lucide-react";
import { whyMeCards } from "@/data/whyme";
import { staggerContainer, fadeUp } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  Lightbulb, BookOpen, Focus, Zap, Users, Clock, Target, Shield,
};

export default function WhyMe() {
  return (
    <section
      id="why-me"
      className="relative section-pad px-6 md:px-12 bg-black overflow-hidden"
    >
      <style>{`
        .whyme-card {
          transition: transform 300ms cubic-bezier(0.25, 1, 0.5, 1), 
                      border-color 300ms ease, 
                      box-shadow 300ms ease;
        }

        .whyme-card:hover {
          border-color: #0BBDC6 !important;
          box-shadow: 0 20px 40px rgba(11, 189, 196, 0.1) !important;
        }
      `}</style>

      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-coral-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 blob-1 bg-coral-900/20"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 blob-2 bg-cyan-900/20"
          animate={{ scale: [1, 0.9, 1], rotate: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-400 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            The Difference
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-white"
          >
            Why Work{" "}
            <span className="gradient-text-coral">With Me?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-400 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            Beyond technical skills — here&apos;s what makes our collaboration exceptional.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {whyMeCards.map((card, index) => {
            const Icon = iconMap[card.icon] || Lightbulb;
            const isCoral = index % 2 === 0;
            const themeColor = isCoral ? "#F26953" : "#0BBDC6";
            const bgGlow = isCoral ? "rgba(242, 105, 83, 0.08)" : "rgba(11, 189, 196, 0.08)";
            const borderGlow = isCoral ? "rgba(242, 105, 83, 0.25)" : "rgba(11, 189, 196, 0.25)";

            return (
              <motion.div
                key={card.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="whyme-card group relative rounded-2xl p-7 border border-white/5 bg-white/[0.02] overflow-hidden cursor-default"
              >
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top left, ${themeColor}12, transparent 65%)`,
                  }}
                />

                {/* Icon wrapper inside a modern rounded-square container */}
                <div className="relative z-10 mb-5">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 select-none group-hover:scale-108"
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: `1px solid ${borderGlow}`,
                      boxShadow: `0 0 12px ${bgGlow}`,
                    }}
                  >
                    <Icon style={{ color: themeColor }} size={22} />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-white font-extrabold text-base mb-2 font-raleway group-hover:text-cyan-400 transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-white/85 text-sm leading-relaxed font-quicksand group-hover:text-white transition-colors duration-300 mt-2.5">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
