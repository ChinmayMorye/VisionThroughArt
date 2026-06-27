"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 80);

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center gap-8"
        >
          {/* Background blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute -top-32 -right-32 w-80 h-80 blob-1 bg-coral-100/60"
              animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-32 -left-32 w-64 h-64 blob-2 bg-cyan-100/50"
              animate={{ scale: [1, 0.9, 1], rotate: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-6xl font-black font-raleway"
            >
              <span className="text-black">D</span>
              <span className="gradient-text-coral">RUSH</span>
              <span className="text-black">TI</span>
            </motion.div>

            {/* Animated brush stroke */}
            <motion.svg
              viewBox="0 0 120 20"
              className="w-32 h-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.path
                d="M5 10 Q30 3 60 10 Q90 17 115 10"
                stroke="#F26953"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              />
            </motion.svg>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-sm font-quicksand font-semibold tracking-wider uppercase"
            >
              Graphic Designer & Illustrator
            </motion.p>

            {/* Progress bar */}
            <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-coral-500 to-cyan-500 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Exit animation overlay */}
          <motion.div
            className="absolute inset-0 bg-coral-500"
            initial={{ scaleY: 0, transformOrigin: "bottom" }}
            exit={{ scaleY: 1, transformOrigin: "bottom" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
