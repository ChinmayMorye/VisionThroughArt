"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { brands } from "@/data/brands";
import { staggerContainer, fadeUp } from "@/lib/animations";
import MarqueeTrack from "@/components/ui/MarqueeTrack";

function BrandChip({ name }: { name: string }) {
  return (
    <div
      className="brand-chip-card flex items-center justify-center mx-3 md:mx-6 min-w-[120px] md:min-w-[140px] h-14 md:h-16 bg-white rounded-2xl px-6 md:px-8 shadow-sm border border-gray-100 transition-all duration-300 cursor-default select-none group"
    >
      <span className="text-gray-600 font-bold text-xs md:text-sm tracking-wide font-raleway group-hover:text-coral-500 transition-colors duration-300 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default function Brands() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let active = true;

    const updateSpotlight = () => {
      if (!active) return;

      const rect = section.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const maxDistance = Math.min(rect.width / 2, 250); // tight range for center spotlight activation

      const cards = section.querySelectorAll(".brand-chip-card");
      cards.forEach((card) => {
        const el = card as HTMLElement;
        const cardRect = el.getBoundingClientRect();
        
        // Only run calculations if the element is currently visible (width > 0)
        if (cardRect.width > 0) {
          const cardCenter = cardRect.left + cardRect.width / 2;
          const distance = Math.abs(cardCenter - center);

          if (distance < maxDistance) {
            const pct = 1 - distance / maxDistance;
            // Smooth custom curve (sine ease out)
            const smoothPct = Math.sin((pct * Math.PI) / 2);

            const scale = 1.0 + 0.12 * smoothPct; // scales up to 1.12x in center
            const opacity = 0.85 + 0.15 * smoothPct; // opacity up to 1.0 in center
            const brightness = 0.9 + 0.1 * smoothPct; // brightness up to 1.0 in center
            const shadowGlow = smoothPct;

            el.style.setProperty("--spotlight-scale", scale.toFixed(3));
            el.style.setProperty("--spotlight-opacity", opacity.toFixed(3));
            el.style.setProperty("--spotlight-brightness", brightness.toFixed(3));
            el.style.setProperty("--spotlight-border", `rgba(11, 189, 196, ${smoothPct.toFixed(3)})`);
            el.style.setProperty("--spotlight-glow", `rgba(11, 189, 196, ${(0.15 * shadowGlow).toFixed(3)})`);
          } else {
            el.style.setProperty("--spotlight-scale", "1.0");
            el.style.setProperty("--spotlight-opacity", "0.85");
            el.style.setProperty("--spotlight-brightness", "0.9");
            el.style.setProperty("--spotlight-border", "rgba(11, 189, 196, 0)");
            el.style.setProperty("--spotlight-glow", "rgba(11, 189, 196, 0)");
          }
        }
      });

      requestAnimationFrame(updateSpotlight);
    };

    updateSpotlight();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="brands"
      ref={sectionRef}
      className="relative section-pad overflow-hidden bg-gray-50/50"
    >
      <style>{`
        .brand-chip-card {
          transform: scale(var(--spotlight-scale, 1.0)) translateY(0);
          opacity: var(--spotlight-opacity, 0.85);
          filter: brightness(var(--spotlight-brightness, 0.9));
          border-color: var(--spotlight-border, rgba(11, 189, 196, 0));
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02), 0 8px 24px var(--spotlight-glow, rgba(11, 189, 196, 0));
          transition: transform 300ms cubic-bezier(0.25, 1, 0.5, 1), 
                      opacity 300ms ease, 
                      border-color 300ms ease, 
                      box-shadow 300ms ease, 
                      filter 300ms ease;
        }

        .brand-chip-card:hover {
          transform: scale(1.12) translateY(-6px) !important;
          opacity: 1 !important;
          border-color: #F26953 !important;
          box-shadow: 0 15px 35px rgba(242, 105, 83, 0.22) !important;
          filter: brightness(1) !important;
        }
      `}</style>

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
      <div className="flex flex-col gap-3 md:gap-5 group">
        {/* Row 1 — right to left (always visible) */}
        <MarqueeTrack speed="normal">
          {brands.map((brand) => (
            <BrandChip key={brand.id} name={brand.name} />
          ))}
        </MarqueeTrack>

        {/* Row 2 — left to right (hidden on mobile, visible on tablet/desktop) */}
        <div className="hidden md:flex w-full">
          <MarqueeTrack speed="slow" reverse>
            {[...brands].reverse().map((brand) => (
              <BrandChip key={`rev-${brand.id}`} name={brand.name} />
            ))}
          </MarqueeTrack>
        </div>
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
