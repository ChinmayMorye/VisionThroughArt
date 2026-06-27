"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  { label: "Behance", href: "https://behance.net/drushtimorye", icon: null, text: "Be" },
  { label: "Instagram", href: "https://instagram.com/drushtimorye", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/drushtimorye", icon: LinkedinIcon },
  { label: "Email", href: "mailto:drushtimorye@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-coral-500/50 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 blob-1 bg-coral-900/20 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 blob-2 bg-cyan-900/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-8"
        >
          {/* Logo */}
          <motion.div variants={fadeUp} className="text-5xl font-black font-raleway">
            <span className="text-white">D</span>
            <span className="gradient-text-coral">RUSH</span>
            <span className="text-white">TI</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="text-gray-400 text-lg max-w-md leading-relaxed"
          >
            Thank you for scrolling. ✨
            <br />
            <span className="text-gray-500 text-sm mt-2 block">
              Made with imagination, coffee and Ctrl + Z.
            </span>
          </motion.p>

          {/* Social Links */}
          <motion.div variants={fadeUp} className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:border-coral-500 hover:text-coral-500 hover:bg-coral-500/10 transition-all duration-300 text-sm font-bold"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon ? (
                  <social.icon size={18} />
                ) : (
                  <span className="font-black">{social.text}</span>
                )}
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-lg h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />

          {/* Copyright */}
          <motion.p variants={fadeUp} className="text-gray-600 text-sm">
            © 2026 Drushti Morye. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
