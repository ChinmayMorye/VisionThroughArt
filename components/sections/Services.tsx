"use client";

import { motion } from "framer-motion";
import { Layers, PenTool, Palette, Megaphone, Share2, Package, Compass } from "lucide-react";
import { services } from "@/data/services";
import { staggerContainer, fadeUp, cardHover } from "@/lib/animations";
import BlobBackground from "@/components/ui/BlobBackground";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  PenTool,
  Palette,
  Megaphone,
  Share2,
  Package,
  Compass,
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative section-pad px-6 md:px-12 bg-gray-50/50 overflow-hidden"
    >
      <BlobBackground variant="minimal" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            What I Do Best
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Services &{" "}
            <span className="gradient-text-coral">Expertise</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            From concept to final deliverable — I bring your creative vision to life with precision and personality.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Palette;
            return (
              <motion.div
                key={service.id}
                variants={fadeUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                custom={i}
                className="group relative bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-gray-100 hover:border-coral-100 transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* Gradient accent top bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-coral-50/0 to-cyan-50/0 group-hover:from-coral-50/50 group-hover:to-cyan-50/30 transition-all duration-500 rounded-3xl" />

                {/* Icon */}
                <motion.div
                  className={`relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="text-white" size={26} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-black mb-3 font-raleway group-hover:text-coral-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-quicksand">
                      {service.description}
                    </p>
                  </div>

                  {service.items && (
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-50 text-gray-600 border border-gray-100 group-hover:bg-coral-50 group-hover:text-coral-650 group-hover:border-coral-100/60 transition-all duration-300 font-quicksand"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
