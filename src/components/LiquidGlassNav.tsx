"use client";

import React from "react";
import { GlassContainer } from "./GlassContainer";

export function LiquidGlassNav({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <GlassContainer
      className={`glass-nav ${className}`}
      intensity="subtle"
      blur={22}
      saturation={130}
      luminosity={105}
      borderWidth={0}
      borderOpacity={0}
      shadowIntensity={0.06}
      mouseTracking={false}
      useAdvancedEffects={false}
      style={{
        background: "var(--glass-nav-bg)",
        border: "1px solid var(--glass-rim-outer)",
        boxShadow:
          "var(--glass-nav-shadow), inset 0 0 0 1px var(--glass-rim-inner)",
      }}
    >
      {children}
    </GlassContainer>
  );
}

export const ExperimentalLiquidGlassNav = LiquidGlassNav;

