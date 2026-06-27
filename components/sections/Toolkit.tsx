"use client";

import { motion } from "framer-motion";
import { toolkit, toolCategories } from "@/data/toolkit";
import { Tool } from "@/types";
import { staggerContainer, fadeUp } from "@/lib/animations";

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-default overflow-hidden"
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{
          background: `radial-gradient(circle at center, ${tool.color}15, transparent 70%)`,
        }}
      />

      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)` }}
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* Icon */}
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-lg"
          style={{ background: tool.color }}
          whileHover={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 0.4 }}
        >
          {tool.icon}
        </motion.div>

        {/* Info */}
        <div>
          <p className="font-bold text-black text-sm font-raleway group-hover:text-gray-800 transition-colors">
            {tool.name}
          </p>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block"
            style={{ color: tool.color, background: `${tool.color}18` }}
          >
            {tool.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      className="relative section-pad px-6 md:px-12 bg-white overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            My Arsenal
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Creative{" "}
            <span className="gradient-text-cyan">Toolkit</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            The software, tools, and AI that power my creative process — from first concept to final pixel.
          </motion.p>
        </motion.div>

        {/* Tools grouped by category */}
        {toolCategories.map((category) => {
          const categoryTools = toolkit.filter((t) => t.category === category);
          return (
            <div key={category} className="mb-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
              >
                <h3 className="text-lg font-black text-black font-raleway">{category}</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent" />
                <span className="text-xs text-gray-400 font-semibold">{categoryTools.length} tools</span>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
              >
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
