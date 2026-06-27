"use client";

import { ReactNode, MouseEvent, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RippleButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "coral" | "cyan" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
}

export default function RippleButton({
  children,
  className,
  onClick,
  variant = "coral",
  size = "md",
  type = "button",
  disabled,
  id,
  "aria-label": ariaLabel,
}: RippleButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const createRipple = (e: MouseEvent<HTMLButtonElement>) => {
    const button = ref.current;
    if (!button || disabled) return;

    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.className =
      "absolute rounded-full pointer-events-none animate-[ripple_0.6s_linear] bg-white/30";

    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
      @keyframes ripple {
        to { transform: scale(4); opacity: 0; }
      }
    `;
    if (!document.head.querySelector("[data-ripple-style]")) {
      styleSheet.setAttribute("data-ripple-style", "true");
      document.head.appendChild(styleSheet);
    }

    const ripple = button.querySelector("span.absolute");
    if (ripple) ripple.remove();
    button.appendChild(circle);
    setTimeout(() => circle.remove(), 600);

    if (onClick) onClick();
  };

  const variantStyles = {
    coral:
      "bg-coral-500 text-white hover:bg-coral-600 shadow-lg hover:shadow-coral-500/40 hover:shadow-xl",
    cyan: "bg-cyan-500 text-white hover:bg-cyan-600 shadow-lg hover:shadow-cyan-500/40 hover:shadow-xl",
    outline:
      "border-2 border-coral-500 text-coral-500 hover:bg-coral-500 hover:text-white",
    ghost:
      "bg-transparent text-foreground hover:bg-gray-100",
  };

  const sizeStyles = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3.5 text-base",
    lg: "px-10 py-4 text-lg",
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      id={id}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={createRipple}
      whileHover={{ scale: disabled ? 1 : 1.04 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      className={cn(
        "relative overflow-hidden rounded-full font-semibold font-raleway transition-all duration-300 inline-flex items-center justify-center gap-2",
        variantStyles[variant],
        sizeStyles[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
