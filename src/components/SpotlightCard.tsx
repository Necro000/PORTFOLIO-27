"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useRef } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  tilt = false,
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (e.pointerType === "mouse" && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      ref.current.style.setProperty("--spot-x", `${px}px`);
      ref.current.style.setProperty("--spot-y", `${py}px`);

      if (
        tilt &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const nx = (px / rect.width - 0.5) * 2;
        const ny = (py / rect.height - 0.5) * 2;
        const rx = (-ny * 2.2).toFixed(2);
        const ry = (nx * 2.2).toFixed(2);
        ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (tilt && ref.current) {
      ref.current.style.transform = "";
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card rounded-2xl will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
