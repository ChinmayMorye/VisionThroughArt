"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeTrackProps {
  children: ReactNode;
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
  className?: string;
  pauseOnHover?: boolean;
}

export default function MarqueeTrack({
  children,
  reverse = false,
  speed = "normal",
  className,
  pauseOnHover = true,
}: MarqueeTrackProps) {
  const speedDuration = {
    slow: "40s",
    normal: "25s",
    fast: "15s",
  };

  return (
    <div
      className={cn("flex overflow-hidden select-none", className)}
      style={{ maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)" }}
    >
      <div
        className={cn(
          "flex min-w-full shrink-0 gap-0 items-center",
          "animate-marquee",
          reverse && "animate-[marquee-reverse_25s_linear_infinite]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: speedDuration[speed],
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
        {children}
      </div>
      <div
        className={cn(
          "flex min-w-full shrink-0 gap-0 items-center",
          "animate-marquee",
          reverse && "animate-[marquee-reverse_25s_linear_infinite]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: speedDuration[speed],
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
