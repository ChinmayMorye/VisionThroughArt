"use client";

import { useEffect, useRef, ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  id?: string;
  "aria-label"?: string;
}

export default function MagneticButton({
  children,
  className,
  strength = 0.3,
  as: Tag = "button",
  href,
  onClick,
  target,
  rel,
  type = "button",
  id,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 30, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = (e.clientX - centerX) * strength;
    const distY = (e.clientY - centerY) * strength;
    x.set(distX);
    y.set(distY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const props = {
    ref: ref as React.RefObject<HTMLButtonElement>,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    className,
    id,
    "aria-label": ariaLabel,
    ...(href && { href, target, rel }),
    ...(Tag === "button" && { type }),
  };

  return (
    <motion.div
      style={{ x: springX, y: springY, display: "inline-flex" }}
      className="relative"
    >
      {Tag === "a" ? (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          onMouseMove={handleMouseMove as React.MouseEventHandler<HTMLAnchorElement>}
          onMouseLeave={handleMouseLeave}
          href={href}
          target={target}
          rel={rel}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
          className={className}
          id={id}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      ) : Tag === "div" ? (
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          onMouseMove={handleMouseMove as React.MouseEventHandler<HTMLDivElement>}
          onMouseLeave={handleMouseLeave}
          onClick={onClick as React.MouseEventHandler<HTMLDivElement>}
          className={className}
          id={id}
          aria-label={ariaLabel}
        >
          {children}
        </div>
      ) : (
        <button
          ref={ref as React.RefObject<HTMLButtonElement>}
          onMouseMove={handleMouseMove as React.MouseEventHandler<HTMLButtonElement>}
          onMouseLeave={handleMouseLeave}
          onClick={onClick}
          type={type}
          className={className}
          id={id}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
