"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/nav";
import { navbarVariants, staggerContainer, fadeUp } from "@/lib/animations";
import RippleButton from "@/components/ui/RippleButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        variants={navbarVariants}
        animate={scrolled ? "scrolled" : "top"}
        initial="top"
        className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-12"
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
            className="flex items-center tracking-tight group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Image
              src="/vta-logo.png"
              alt="Vision Through Art"
              width={160}
              height={37}
              priority
              className="h-8 md:h-9 w-auto object-contain"
            />
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className="relative text-sm font-semibold text-gray-700 hover:text-coral-500 transition-colors duration-200 group"
                whileHover={{ y: -1 }}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-coral-500 rounded-full transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <RippleButton
                variant="coral"
                size="sm"
                id="navbar-hire-btn"
                onClick={() => handleNav("#contact")}
              >
                Hire Me ✨
              </RippleButton>
            </div>

            {/* Hamburger button */}
            <button
              id="mobile-menu-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center relative z-[102]"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 bg-current rounded-full origin-center"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block w-6 h-0.5 bg-current rounded-full"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 bg-current rounded-full origin-center"
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[101] bg-white flex flex-col items-center justify-center"
          >
            {/* Background blobs */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-80 h-80 blob-1 bg-coral-100/50" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 blob-2 bg-cyan-100/40" />
            </div>

            <motion.nav
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="relative z-10 flex flex-col items-center gap-6"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                  variants={fadeUp}
                  className="text-4xl font-black font-raleway text-black hover:text-coral-500 transition-colors duration-200"
                  whileHover={{ x: 10, scale: 1.05 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div variants={fadeUp} className="mt-6">
                <RippleButton
                  variant="coral"
                  size="lg"
                  id="mobile-hire-btn"
                  onClick={() => handleNav("#contact")}
                >
                  Hire Me ✨
                </RippleButton>
              </motion.div>
            </motion.nav>

            {/* Bottom social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute bottom-10 flex gap-6 text-sm text-gray-500 font-semibold"
            >
              {["Behance", "Instagram", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="hover:text-coral-500 transition-colors duration-200"
                >
                  {social}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
