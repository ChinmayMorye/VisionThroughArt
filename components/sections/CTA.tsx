"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import RippleButton from "@/components/ui/RippleButton";

export default function CTA() {
  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-32 px-6 md:px-12">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-coral-500 via-coral-400 to-cyan-500" />

      {/* Animated shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-80 h-80 blob-1 bg-white/10"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-96 h-96 blob-2 bg-black/10"
          animate={{ scale: [1, 0.9, 1], rotate: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-40 h-40 blob-3 bg-white/10"
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Decorative dots */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, white 1.5px, transparent 1.5px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-8"
        >
          {/* Emoji */}
          <motion.div
            variants={fadeUp}
            className="text-6xl"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            🚀
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-raleway text-white leading-tight"
          >
            Let&apos;s Build Something That{" "}
            <span className="relative inline-block">
              Doesn&apos;t Get Ignored.
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-white/50 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.8 }}
                style={{ transformOrigin: "left" }}
              />
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-white/80 text-xl max-w-xl font-quicksand"
          >
            Whether it&apos;s a brand refresh, a campaign, or an illustration series — let&apos;s make
            something the world will actually notice.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <motion.button
              onClick={() => handleNav("#contact")}
              id="cta-hire-btn"
              className="bg-white text-coral-500 font-bold font-raleway text-lg px-10 py-4 rounded-full hover:bg-coral-50 shadow-xl transition-all duration-300 hover:shadow-2xl"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Hire Me ✨
            </motion.button>
            <motion.button
              onClick={() => handleNav("#works")}
              id="cta-portfolio-btn"
              className="border-2 border-white text-white font-bold font-raleway text-lg px-10 py-4 rounded-full hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              View Portfolio →
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-6 text-white/60 text-sm font-semibold"
          >
            {["✓ Fast Turnaround", "✓ Revision Friendly", "✓ 50+ Projects Done", "✓ 15+ Happy Brands"].map(
              (item) => <span key={item}>{item}</span>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
