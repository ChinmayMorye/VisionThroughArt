"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  MousePointer, PenTool, Pencil, Palette, Paintbrush, Sparkles, Star, Layers
} from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

// Badge definitions — label = colored square, icon = lucide vector
const floatingBadges = [
  // Adobe & design app badges
  { id: "ps",   label: "Ps", bgColor: "#31A8FF", top: "6%",    right: "18%",  sz: 32, opacity: 0.90, duration: 8.5,  delay: 0   },
  { id: "ai",   label: "Ai", bgColor: "#FF9A00", bottom: "14%", right: "10%",  sz: 32, opacity: 0.90, duration: 9.5,  delay: 2.1 },
  { id: "fg",   label: "Fg", bgColor: "#F24E1E", top: "52%",   right: "4%",   sz: 30, opacity: 0.85, duration: 7.5,  delay: 1.0 },
  { id: "ae",   label: "Ae", bgColor: "#9999FF", top: "78%",   left: "8%",    sz: 28, opacity: 0.70, duration: 10.0, delay: 3.2 },
  { id: "lr",   label: "Lr", bgColor: "#31A8FF", top: "12%",   left: "6%",    sz: 26, opacity: 0.55, duration: 9.0,  delay: 4.5 },
  { id: "id",   label: "Id", bgColor: "#FF3366", bottom: "30%", left: "3%",   sz: 26, opacity: 0.50, duration: 11.0, delay: 1.8 },
  { id: "pr",   label: "Pr", bgColor: "#9999FF", top: "36%",   right: "2%",   sz: 26, opacity: 0.50, duration: 8.0,  delay: 5.0 },
  { id: "xd",   label: "Xd", bgColor: "#FF61F6", bottom: "6%", right: "30%",  sz: 24, opacity: 0.40, duration: 12.0, delay: 0.7 },
  // Lucide icon elements
  { id: "cursor",     icon: MousePointer, top: "4%",    left: "28%",   iconColor: "text-white/28", iconSize: 16, duration: 8.0,  delay: 0   },
  { id: "pentool",    icon: PenTool,      top: "30%",   left: "4%",    iconColor: "text-white/25", iconSize: 18, duration: 9.0,  delay: 1.5 },
  { id: "pencil",     icon: Pencil,       bottom: "22%", right: "20%", iconColor: "text-white/20", iconSize: 16, duration: 7.0,  delay: 2.5 },
  { id: "palette",    icon: Palette,      top: "65%",   left: "14%",   iconColor: "text-white/25", iconSize: 20, duration: 11.0, delay: 0.5 },
  { id: "paintbrush", icon: Paintbrush,   top: "48%",   left: "1%",    iconColor: "text-white/18", iconSize: 16, duration: 10.0, delay: 3.5 },
  { id: "sparkles",   icon: Sparkles,     top: "20%",   right: "30%",  iconColor: "text-white/35", iconSize: 18, duration: 6.5,  delay: 3.0 },
  { id: "layers",     icon: Layers,       bottom: "48%", left: "9%",   iconColor: "text-white/22", iconSize: 16, duration: 9.5,  delay: 4.0 },
  { id: "star",       icon: Star,         top: "88%",   right: "16%",  iconColor: "text-white/18", iconSize: 14, duration: 7.2,  delay: 2.2 },
];

export default function CTA() {
  // Spring-smoothed mouse parallax values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothXLeft  = useSpring(rawX, { stiffness: 55, damping: 22 });
  const smoothYLeft  = useSpring(rawY, { stiffness: 55, damping: 22 });
  const smoothXRight = useSpring(rawX, { stiffness: 35, damping: 16 });
  const smoothYRight = useSpring(rawY, { stiffness: 35, damping: 16 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth  - 0.5) * 22);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 22);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new globalThis.Image();
    img.src = "/cta-character.jpg";
    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);

      const width = canvas.width;
      const height = canvas.height;
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;

      // Flood fill keying out the checkerboard gray/white background
      const visited = new Uint8Array(width * height);
      const queue: [number, number][] = [];

      // Seed queue with border coordinates
      for (let x = 0; x < width; x++) {
        queue.push([x, 0]);
        queue.push([x, height - 1]);
      }
      for (let y = 0; y < height; y++) {
        queue.push([0, y]);
        queue.push([width - 1, y]);
      }

      const isBgColor = (r: number, g: number, b: number) => {
        const diff = Math.max(Math.abs(r - g), Math.abs(g - b), Math.abs(b - r));
        const avg = (r + g + b) / 3;
        // Check if grayscale-ish and light
        if (diff < 10 && avg > 175) return true;
        if (r > 230 && g > 230 && b > 230) return true;
        return false;
      };

      let head = 0;
      while (head < queue.length) {
        const [cx, cy] = queue[head++];
        const idx = cy * width + cx;
        if (visited[idx]) continue;
        visited[idx] = 1;

        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];

        if (isBgColor(r, g, b)) {
          data[p + 3] = 0; // Transparent

          // Queue valid adjacent pixels
          if (cx > 0) queue.push([cx - 1, cy]);
          if (cx < width - 1) queue.push([cx + 1, cy]);
          if (cy > 0) queue.push([cx, cy - 1]);
          if (cy < height - 1) queue.push([cx, cy + 1]);
        }
      }

      ctx.putImageData(imgData, 0, 0);
    };
  }, []);

  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-28 md:py-36 px-6 md:px-12 bg-gradient-to-br from-[#0BBDC6] via-[#08A4AC] to-[#F26953]">
      <style>{`
        .cta-btn-primary {
          transition: transform 300ms cubic-bezier(0.25, 1, 0.5, 1),
                      box-shadow 300ms ease,
                      background-color 300ms ease;
        }
        .cta-btn-primary:hover {
          transform: translateY(-5px) scale(1.03) !important;
          box-shadow: 0 18px 42px rgba(255,255,255,0.42), 0 6px 18px rgba(242,105,83,0.20) !important;
        }
        .cta-btn-secondary {
          transition: transform 300ms cubic-bezier(0.25, 1, 0.5, 1),
                      background-color 300ms ease,
                      box-shadow 300ms ease;
        }
        .cta-btn-secondary:hover {
          transform: translateY(-5px) scale(1.03) !important;
          background-color: rgba(255,255,255,0.15) !important;
          box-shadow: 0 18px 38px rgba(11,189,196,0.32) !important;
        }
      `}</style>

      {/* Mesh Gradient Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#F26953]/25 blur-[120px]"
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[550px] h-[550px] rounded-full bg-white/20 blur-[100px]"
          animate={{
            x: [0, -70, 0],
            y: [0, 90, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Subtle Grain Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none select-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Large Transparent VTA Triangle Background Decoration */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 w-[550px] h-[550px] opacity-[0.03] pointer-events-none text-white">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-1">
          <polygon points="50,12 90,85 10,85" />
        </svg>
      </div>

      {/* Soft Light Rays */}
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" 
        style={{ transform: "rotate(-10deg) scale(1.4)" }}
      />

      {/* Tiny floating dots pattern background */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0 lg:gap-8">

          {/* ── LEFT COLUMN ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left"
            style={{ x: smoothXLeft, y: smoothYLeft }}
          >
            {/* Rocket */}
            <motion.div
              variants={fadeUp}
              className="text-5xl mb-7"
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.06, 1], y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              🚀
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-[3.4rem] font-black font-raleway text-white leading-[1.12] tracking-tight max-w-lg mb-7"
            >
              Let&apos;s Build Something That{" "}
              <span className="relative inline-block text-black">
                Doesn&apos;t Get Ignored.
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-[3px] bg-white/55 rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                />
              </span>
            </motion.h2>

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className="w-14 h-[2px] bg-white/35 rounded-full mb-8 hidden lg:block"
            />

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-white/90 text-lg md:text-xl max-w-md font-quicksand leading-relaxed mb-9 mx-auto lg:mx-0"
            >
              Whether it&apos;s a brand refresh, a campaign, or an illustration series — let&apos;s make
              something the world will actually notice.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-9 w-full sm:w-auto"
            >
              <button
                onClick={() => handleNav("#contact")}
                id="cta-hire-btn"
                className="cta-btn-primary bg-white text-[#F26953] font-black font-raleway text-base px-9 py-4 rounded-full shadow-lg text-center w-full sm:w-auto"
              >
                Hire Me ✨
              </button>
              <button
                onClick={() => handleNav("#works")}
                id="cta-portfolio-btn"
                className="cta-btn-secondary border-2 border-white text-white bg-white/[0.06] font-black font-raleway text-base px-9 py-4 rounded-full shadow-md text-center w-full sm:w-auto"
              >
                View Portfolio →
              </button>
            </motion.div>

            {/* Achievement strip */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-white text-xs md:text-sm font-bold font-quicksand bg-black/[0.16] backdrop-blur-md rounded-2xl px-5 py-3.5 border border-white/10 w-fit mx-auto lg:mx-0"
            >
              <span>✓ Fast Turnaround</span>
              <span className="text-white/25 font-light hidden sm:inline">|</span>
              <span>✓ Revision Friendly</span>
              <span className="text-white/25 font-light hidden sm:inline">|</span>
              <span>✓ 50+ Projects Done</span>
              <span className="text-white/25 font-light hidden sm:inline">|</span>
              <span>✓ 15+ Happy Brands</span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN ── */}
          <div className="lg:col-span-6 relative h-[460px] md:h-[520px] lg:h-[580px] flex items-end justify-center overflow-visible w-full mt-14 lg:mt-0">

            {/* Spring parallax wrapper */}
            <motion.div
              className="relative w-full h-full flex items-end justify-center overflow-visible"
              style={{ x: smoothXRight, y: smoothYRight }}
            >

              {/* Floating badges + icons */}
              {floatingBadges.map(({ id, icon: Icon, top, left, right, bottom,
                  bgColor, label, iconColor, sz, iconSize, opacity = 1, duration, delay }) => (
                <motion.div
                  key={id}
                  className="absolute pointer-events-none select-none z-20"
                  style={{ top, left, right, bottom, opacity }}
                  animate={{
                    y: [-6, 7, -6],
                    rotate: [0, label ? 5 : 11, label ? -5 : -11, 0],
                  }}
                  transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
                >
                  {Icon ? (
                    <Icon className={iconColor} size={iconSize ?? 18} />
                  ) : (
                    <div
                      className="rounded-[8px] flex items-center justify-center text-white font-black shadow-md select-none"
                      style={{
                        background: bgColor,
                        width: sz,
                        height: sz,
                        fontSize: (sz ?? 30) * 0.33,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {label}
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Slowly rotating VTA outline triangle */}
              <motion.div
                className="absolute pointer-events-none select-none z-10 bottom-14 left-[14%] w-10 h-10 opacity-18 text-white"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-[1.5]">
                  <polygon points="50,14 88,84 12,84" />
                </svg>
              </motion.div>

              {/* Bezier accent */}
              <motion.div
                className="absolute pointer-events-none select-none z-10 top-[18%] left-[16%] w-16 h-8 opacity-15 text-white"
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg viewBox="0 0 100 40" className="w-full h-full stroke-current fill-none" strokeWidth="1.2">
                  <path d="M0,20 C30,0 70,40 100,20" />
                </svg>
              </motion.div>

              {/* Shadow oval */}
              <motion.div
                className="absolute bottom-4 w-56 h-5 bg-black/20 blur-2xl rounded-full z-0"
                animate={{ scaleX: [1, 0.83, 1], opacity: [0.48, 0.26, 0.48] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Character — ~35% larger than before */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[340px] md:w-[410px] lg:w-[460px] select-none"
              >
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.09)]"
                />
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

