"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";
import BlobBackground from "@/components/ui/BlobBackground";

const BehanceIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="flex-shrink-0"
  >
    <path d="M8.2 5c1.8 0 3.2.3 4.2 1 .9.7 1.4 1.8 1.4 3.2 0 1.2-.4 2.2-1.2 2.8.9.7 1.4 1.8 1.4 3.2 0 1.5-.5 2.7-1.6 3.5-1 1-2.6 1.3-4.7 1.3H2V5h6.2zm-.8 5.4h1.7c.9 0 1.4-.4 1.4-1.1s-.5-1-1.4-1H7.4v2.1zm0 5.8h1.9c1 0 1.5-.4 1.5-1.2s-.5-1.1-1.5-1.1H7.4v2.3zm14-5.2c-.3-1-.9-1.8-1.8-2.3-.9-.6-2-.8-3.2-.8-1.6 0-2.9.5-3.8 1.5s-1.4 2.4-1.4 4.2c0 1.7.4 3.1 1.3 4 1 .9 2.2 1.4 3.8 1.4 1.8 0 3.2-.6 4.1-1.8l-1.8-1.1c-.6.8-1.4 1.2-2.3 1.2-1.7 0-2.6-.9-2.7-2.7h7v-.5c0-1.2-.2-2.3-.5-3.2zm-5.7 1.5c.2-1.3.9-2 2.2-2 1.2 0 1.9.7 2.1 2h-4.3zM15 5.5h6v1.2h-6V5.5z" />
  </svg>
);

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
              className="text-[#F26953] font-bold text-sm uppercase tracking-[4px] mb-4"
            >
              MY STORY ON PAPER
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-5xl md:text-6xl font-black font-raleway text-black"
            >
              Resume & <span className="text-[#F26953]">Portfolio</span>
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
            whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeInOut" } }}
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
                <p className="text-[#F26953] font-bold text-sm">Graphic Designer & Illustrator</p>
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
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-lg px-4 sm:px-0"
          >
            <motion.a
              href="/resume.pdf"
              download="Drushti_Morye_Resume.pdf"
              id="resume-download-btn"
              className="flex items-center justify-center gap-3 bg-[#F26953] text-white font-bold font-raleway px-9 py-4 rounded-full shadow-md shadow-[#F26953]/25 hover:bg-[#DE523B] hover:shadow-xl hover:shadow-[#F26953]/35 transition-all duration-300 w-full sm:w-auto text-center"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={20} className="flex-shrink-0" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href="https://www.behance.net/VisionThroughArt"
              target="_blank"
              rel="noopener noreferrer"
              id="behance-portfolio-btn"
              className="flex items-center justify-center gap-3 bg-white border border-black text-black font-bold font-raleway px-9 py-4 rounded-full shadow-md hover:border-[#0BBDC6] hover:text-[#0BBDC6] hover:shadow-lg hover:shadow-[#0BBDC6]/30 transition-all duration-300 w-full sm:w-auto text-center"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <BehanceIcon size={20} />
              <span>Behance Portfolio</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
