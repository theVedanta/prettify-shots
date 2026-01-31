"use client";

import * as React from "react";

import { getGradient, type GradientId } from "@/lib/studio/templates";
import { NOISE_SVG } from "@/lib/studio/ui";

export function CanvasBackground(props: { gradientId: GradientId }) {
  const gradient = getGradient(props.gradientId);

  return (
    <>
      <div
        className="absolute inset-0"
        style={{ backgroundImage: gradient.css }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{ backgroundImage: `url(${NOISE_SVG})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(0,0,0,0.18),transparent_58%)]" />
    </>
  );
}
