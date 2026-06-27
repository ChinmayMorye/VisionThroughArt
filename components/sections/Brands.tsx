"use client";

import { motion } from "framer-motion";
import { brands } from "@/data/brands";
import { staggerContainer, fadeUp } from "@/lib/animations";
import MarqueeTrack from "@/components/ui/MarqueeTrack";

function BrandChip({ name }: { name: string }) {
  return (
    <motion.div
      className="flex items-center justify-center mx-6 min-w-[120px] h-16 bg-white rounded-2xl px-8 shadow-sm border border-gray-100 hover:border-coral-200 hover:shadow-md transition-all duration-300 cursor-default group"
      whileHover={{ scale: 1.08, y: -3 }}
      transition={{ duration: 0.2 }}
    >
      <span className="text-gray-600 font-bold text-sm tracking-wide font-raleway group-hover:text-coral-500 transition-colors duration-300 whitespace-nowrap">
        {name}
      </span>
    </motion.div>
  );
}

export default function Brands() {
  const row1 = brands.slice(0, Math.ceil(brands.length / 2));
  const row2 = brands.slice(Math.ceil(brands.length / 2));

  return (
    <section
      id="brands"
      className="relative section-pad overflow-hidden bg-gray-50/50"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14 px-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            Worked With
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Trusted by{" "}
            <span className="gradient-text-coral">Great Brands</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-lg mx-auto font-quicksand"
          >
            From legacy FMCG giants to emerging challengers — brands that trusted me with their visual stories.
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div className="flex flex-col gap-5 group">
        {/* Row 1 — left to right */}
        <MarqueeTrack speed="normal">
          {brands.map((brand) => (
            <BrandChip key={brand.id} name={brand.name} />
          ))}
        </MarqueeTrack>

        {/* Row 2 — right to left */}
        <MarqueeTrack speed="slow" reverse>
          {[...brands].reverse().map((brand) => (
            <BrandChip key={`rev-${brand.id}`} name={brand.name} />
          ))}
        </MarqueeTrack>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-12 px-6"
      >
        <p className="text-gray-400 font-quicksand text-sm">
          ...and many more exciting collaborations in progress ✨
        </p>
      </motion.div>
    </section>
  );
}
