import type { HTMLAttributes, ReactNode } from "react";

export type CardTint = "none" | "peach" | "cobalt" | "butter" | "sage" | "lilac";

const TINT_VARS: Record<CardTint, string> = {
  none: "var(--bg-elevated)",
  peach: "var(--tint-peach)",
  cobalt: "var(--tint-cobalt)",
  butter: "var(--tint-butter)",
  sage: "var(--tint-sage)",
  lilac: "var(--tint-lilac)",
};

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  size?: "sm" | "md" | "lg";
  tint?: CardTint;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  interactive = false,
  size = "md",
  tint = "none",
  // kept optional for clean API compatibility
  tilt: _tilt,
  style,
  ...rest
}: SpotlightCardProps) {
  const shadowClass =
    size === "lg"
      ? "brutal-card-lg"
      : size === "sm"
        ? "brutal-card-sm"
        : "";

  return (
    <div
      style={{
        backgroundColor: TINT_VARS[tint],
        ...style,
      }}
      className={`brutal-card rounded-2xl ${shadowClass} ${
        interactive ? "brutal-card-interactive" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
