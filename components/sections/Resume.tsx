"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";
import BlobBackground from "@/components/ui/BlobBackground";

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative section-pad px-6 md:px-12 bg-white overflow-hidden"
    >
      <BlobBackground variant="minimal" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-10"
        >
          {/* Header */}
          <div>
            <motion.p
              variants={fadeUp}
              className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
            >
              My Story on Paper
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-5xl md:text-6xl font-black font-raleway text-black"
            >
              Resume &{" "}
              <span className="gradient-text-coral">Portfolio</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
            >
              Download my resume or explore my full portfolio on Behance to see the complete body of work.
            </motion.p>
          </div>

          {/* Resume preview card */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-coral-100 to-cyan-100 rounded-bl-[80px] opacity-60" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              {/* Resume icon */}
              <div className="w-24 h-28 bg-white rounded-xl shadow-md border border-gray-100 flex flex-col items-center justify-center gap-2 flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-coral-400 to-coral-600 flex items-center justify-center">
                  <Download className="text-white" size={20} />
                </div>
                <div className="space-y-1 w-12">
                  <div className="h-1.5 bg-gray-200 rounded-full" />
                  <div className="h-1.5 bg-gray-200 rounded-full w-3/4" />
                  <div className="h-1.5 bg-gray-200 rounded-full" />
                  <div className="h-1.5 bg-gray-200 rounded-full w-1/2" />
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">PDF</p>
              </div>

              <div className="flex-1 text-left">
                <h3 className="text-xl font-black font-raleway text-black">Drushti Morye</h3>
                <p className="text-coral-500 font-bold text-sm">Graphic Designer & Illustrator</p>
                <p className="text-gray-500 text-sm mt-2 font-quicksand leading-relaxed">
                  BFA Applied Art · 3+ Years Experience · Mumbai, India
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {["Branding", "Illustration", "Ad Campaigns"].map((tag) => (
                    <span
                      key={tag}
                      className="bg-coral-50 text-coral-600 text-[11px] font-bold px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-5">
            <motion.a
              href="/resume.pdf"
              download="Drushti_Morye_Resume.pdf"
              id="resume-download-btn"
              className="flex items-center gap-3 bg-coral-500 text-white font-bold font-raleway px-9 py-4 rounded-full shadow-lg shadow-coral-500/30 hover:bg-coral-600 hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={20} />
              Download Resume
            </motion.a>

            <motion.a
              href="https://behance.net/drushtimorye"
              target="_blank"
              rel="noopener noreferrer"
              id="behance-profile-btn"
              className="flex items-center gap-3 border-2 border-black text-black font-bold font-raleway px-9 py-4 rounded-full hover:bg-black hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <ExternalLink size={20} />
              Open Behance
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
