"use client";

import { motion } from "framer-motion";

interface BlobBackgroundProps {
  className?: string;
  variant?: "hero" | "section" | "minimal";
}

export default function BlobBackground({ className, variant = "section" }: BlobBackgroundProps) {
  if (variant === "hero") {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {/* Large coral blob */}
        <motion.div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] blob-1 bg-coral-200/40"
          animate={{
            scale: [1, 1.1, 1.05, 1],
            rotate: [0, 10, -5, 0],
            x: [0, 20, -10, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cyan blob */}
        <motion.div
          className="absolute top-40 -left-20 w-[400px] h-[400px] blob-2 bg-cyan-200/30"
          animate={{
            scale: [1, 0.9, 1.1, 1],
            rotate: [0, -15, 8, 0],
            x: [0, -15, 20, 0],
            y: [0, 25, -15, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        {/* Small accent blob */}
        <motion.div
          className="absolute bottom-20 right-1/3 w-[250px] h-[250px] blob-3 bg-coral-100/50"
          animate={{
            scale: [1, 1.2, 0.95, 1],
            rotate: [0, 20, -10, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        {/* Decorative dots grid */}
        <div className="absolute top-20 left-20 w-48 h-48 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, #F26953 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute bottom-20 right-20 w-48 h-48 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, #0BBDC6 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <motion.div
          className="absolute -top-16 -right-16 w-[300px] h-[300px] blob-1 bg-coral-100/40"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-16 -left-16 w-[250px] h-[250px] blob-2 bg-cyan-100/30"
          animate={{ scale: [1, 0.9, 1], rotate: [0, -8, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="absolute -top-24 -right-24 w-[400px] h-[400px] blob-1 bg-coral-100/40"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 15, 0], x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 -left-24 w-[350px] h-[350px] blob-2 bg-cyan-100/30"
        animate={{ scale: [1, 0.9, 1], rotate: [0, -12, 0], x: [0, -15, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-[200px] h-[200px] blob-3 bg-coral-50/60"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 5 }}
      />
    </div>
  );
}
