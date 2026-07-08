"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Film, Box, Cpu, ChevronDown, Sparkles, Pencil, MousePointer } from "lucide-react";
import { toolkit } from "@/data/toolkit";
import { Tool } from "@/types";
import { staggerContainer, fadeUp } from "@/lib/animations";

const proficiencyMap: Record<string, string> = {
  photoshop: "95%",
  illustrator: "90%",
  figma: "85%",
  procreate: "90%",
  canva: "95%",
  lightroom: "80%",
  aftereffects: "85%",
  premiere: "80%",
  maya: "75%",
  chatgpt: "90%",
  claude: "90%",
  gemini: "85%",
  firefly: "80%",
  freepik: "85%",
};

const categories = [
  { key: "Design", label: "Design", icon: Palette },
  { key: "Motion", label: "Motion", icon: Film },
  { key: "3D", label: "3D", icon: Box },
  { key: "AI", label: "AI Tools", icon: Cpu },
];

function ToolCard({ tool }: { tool: Tool }) {
  const proficiency = proficiencyMap[tool.id] || "80%";
  
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -5 }}
      className="brand-tool-card group relative bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between transition-all duration-300 cursor-default overflow-hidden select-none"
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${tool.color}10, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* App Icon */}
        <div 
          className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_4px_10px_-2px_rgba(0,0,0,0.1)] flex-shrink-0 group-hover:scale-105 transition-transform duration-300 select-none"
          style={{ 
            background: `linear-gradient(135deg, ${tool.color}, ${tool.color}dd)`,
          }}
        >
          {tool.icon}
        </div>
        
        {/* Names */}
        <div className="min-w-0 flex-1">
          <p className="font-bold text-black text-sm font-raleway truncate">
            {tool.name}
          </p>
          <p className="text-[10px] font-semibold text-gray-400 font-raleway uppercase tracking-wider mt-0.5">
            {tool.category === "AI" ? "AI Tool" : tool.category}
          </p>
        </div>
      </div>
      
      {/* Proficiency Indicator */}
      <div className="relative z-10 mt-5 flex flex-col gap-1.5">
        <div className="flex justify-between items-center text-[10px] font-bold font-raleway text-gray-400">
          <span>Proficiency</span>
          <span style={{ color: tool.color }}>{proficiency}</span>
        </div>
        <div className="w-full bg-gray-100/80 rounded-full h-1 overflow-hidden">
          <motion.div 
            className="h-1 rounded-full" 
            style={{ 
              backgroundColor: tool.color,
            }}
            initial={{ width: 0 }}
            whileInView={{ width: proficiency }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Toolkit() {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    Design: true,
    Motion: true,
    "3D": true,
    AI: true,
  });

  const toggleCategory = (categoryKey: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryKey]: !prev[categoryKey],
    }));
  };

  return (
    <section
      id="toolkit"
      className="relative section-pad px-6 md:px-12 bg-white overflow-hidden"
    >
      <style>{`
        .brand-tool-card {
          transition: transform 300ms cubic-bezier(0.25, 1, 0.5, 1), 
                      border-color 300ms ease, 
                      box-shadow 300ms ease;
        }

        .brand-tool-card:hover {
          transform: translateY(-5px) !important;
          border-color: #0BBDC6 !important;
          box-shadow: 0 15px 30px rgba(11, 189, 196, 0.12) !important;
        }
      `}</style>

      {/* Subtle Dotted Pattern */}
      <div className="absolute top-12 left-12 w-48 h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#0BBDC6 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute bottom-12 right-12 w-48 h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#F26953 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Outlined Geometric Shapes (Triangle, Curve, Cursor, Pencil) */}
      <motion.div
        className="absolute top-1/4 right-8 w-24 h-24 pointer-events-none opacity-20 text-gray-200"
        animate={{ rotate: 360, y: [0, -10, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-1">
          <polygon points="50,15 90,85 10,85" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 left-8 w-32 h-16 pointer-events-none opacity-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 40" className="w-full h-full stroke-coral-500 fill-none" strokeWidth="1.5">
          <path d="M0,20 C30,0 70,40 100,20" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-1/3 left-16 text-coral-400 opacity-20 pointer-events-none"
        animate={{ y: [-8, 8, -8], rotate: 15 }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={22} />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 right-16 text-cyan-400 opacity-20 pointer-events-none"
        animate={{ x: [-6, 6, -6], y: [-6, 6, -6], rotate: -15 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Pencil size={18} />
      </motion.div>

      <motion.div
        className="absolute top-16 left-1/2 text-gray-300 opacity-15 pointer-events-none"
        animate={{ x: [0, 10, 0], y: [0, 5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer size={20} className="rotate-[75deg]" />
      </motion.div>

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
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            My Arsenal
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Creative <span className="gradient-text-cyan">Toolkit</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            The software, tools, and AI that power my creative process — from first concept to final pixel.
          </motion.p>
        </motion.div>

        {/* 2x2 Grid / Responsive Columns */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {categories.map(({ key, label, icon: CategoryIcon }) => {
            const categoryTools = toolkit.filter((t) => t.category === key);
            const isExpanded = expandedCategories[key] !== false;

            return (
              <motion.div
                key={key}
                variants={fadeUp}
                className="bg-white border border-gray-100 rounded-[24px] p-6 md:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Category Header */}
                <div 
                  className="flex items-center justify-between cursor-pointer select-none pb-4 border-b border-gray-50 group/header"
                  onClick={() => toggleCategory(key)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-700 group-hover/header:bg-cyan-50 group-hover/header:text-cyan-500 transition-colors duration-300">
                      <CategoryIcon size={24} className="stroke-1.5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-black font-raleway leading-none group-hover/header:text-cyan-600 transition-colors duration-300">
                        {label}
                      </h3>
                      <span className="text-xs font-semibold text-cyan-500 mt-1.5 inline-block">
                        {categoryTools.length} tools
                      </span>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: isExpanded ? 0 : -90 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-400 p-1.5 hover:bg-gray-50 rounded-lg group-hover/header:text-cyan-500 transition-colors duration-300"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>

                {/* Collapsible Tool Grid */}
                <motion.div
                  initial={false}
                  animate={{ 
                    height: isExpanded ? "auto" : 0,
                    opacity: isExpanded ? 1 : 0
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                    {categoryTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
