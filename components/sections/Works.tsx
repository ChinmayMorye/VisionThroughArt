"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { projects, projectCategories } from "@/data/works";
import { Project, ProjectCategory } from "@/types";
import { staggerContainer, fadeUp, scaleIn } from "@/lib/animations";

function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      variants={scaleIn}
      className="group relative overflow-hidden rounded-2xl bg-gray-100 cursor-pointer"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/works/${project.slug}`} id={`work-${project.id}`} aria-label={project.title}>
        {/* Image placeholder with gradient */}
        <div
          className="relative overflow-hidden aspect-[4/3]"
          style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)` }}
        >
          {/* Gradient background as image placeholder */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${project.color}30, ${project.color}60)` }}
          >
            <div className="text-center p-6">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl shadow-lg"
                style={{ background: project.color }}
              >
                🎨
              </div>
              <p className="text-white font-bold text-sm opacity-80">{project.client}</p>
            </div>
          </div>

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-400"
          >
            <motion.p
              className="text-white font-bold text-lg font-raleway text-center px-4"
              initial={{ y: 10 }}
              whileInView={{ y: 0 }}
            >
              {project.title}
            </motion.p>
            <span className="bg-coral-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
              View Case Study →
            </span>
          </motion.div>

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span
              className="text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm"
              style={{ background: `${project.color}CC` }}
            >
              {project.category}
            </span>
          </div>
        </div>

        {/* Card info */}
        <div className="p-5 bg-white border-t border-gray-100">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-bold text-black font-raleway text-base group-hover:text-coral-500 transition-colors duration-200">
                {project.title}
              </h3>
              <p className="text-gray-500 text-sm mt-1 font-quicksand line-clamp-2">
                {project.description}
              </p>
            </div>
            <span className="text-gray-400 text-sm font-semibold shrink-0">{project.year}</span>
          </div>

          {/* Tools */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-2 py-0.5 rounded-md"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Works() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="works" className="relative section-pad px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Featured{" "}
            <span className="gradient-text-cyan">Works</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            A curated selection of projects across branding, illustration, campaigns, and more.
          </motion.p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {projectCategories.map((cat) => (
            <motion.button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveCategory(cat as ProjectCategory)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-coral-500 text-white shadow-lg shadow-coral-500/30"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Works grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <WorkCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-400"
          >
            <p className="text-4xl mb-3">🎨</p>
            <p className="font-semibold">No projects in this category yet.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
