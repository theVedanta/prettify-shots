"use client";

import * as React from "react";

import { CanvasBackground } from "@/components/studio/renderers/canvas-background";
import { TemplateGradientCard } from "@/components/studio/renderers/template-gradient-card";
import { TemplateMacBookMockup } from "@/components/studio/renderers/template-macbook";
import { TemplateMacOSWindow } from "@/components/studio/renderers/template-macos-window";
import { clamp } from "@/lib/studio/ui";
import type {
  FitMode,
  GradientId,
  ShadowPreset,
  TemplateConfig,
} from "@/lib/studio/templates";

export type ArtboardProps = {
  template: TemplateConfig;
  imageUrl: string;
  gradientId: GradientId;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
  fit: FitMode;
};

export const Artboard = React.forwardRef<HTMLDivElement, ArtboardProps>(
  ({ template, imageUrl, gradientId, padding, radius, shadow, fit }, ref) => {
    const base = template.base;
    const pad = clamp(padding, 0, 240);
    const clampedRadius = clamp(radius, 0, 80);

    return (
      <div
        ref={ref}
        className="relative overflow-hidden"
        style={{
          width: base.width,
          height: base.height,
        }}
      >
        <CanvasBackground gradientId={gradientId} />

        {template.id === "gradient" && (
          <TemplateGradientCard
            imageUrl={imageUrl}
            fit={fit}
            padding={pad}
            radius={clampedRadius}
            shadow={shadow}
          />
        )}

        {template.id === "macos-window" && (
          <TemplateMacOSWindow
            imageUrl={imageUrl}
            fit={fit}
            padding={pad}
            radius={clampedRadius}
            shadow={shadow}
          />
        )}

        {template.id === "macbook" && (
          <TemplateMacBookMockup
            template={template}
            imageUrl={imageUrl}
            fit={fit}
            padding={pad}
            radius={clampedRadius}
          />
        )}
      </div>
    );
  },
);

Artboard.displayName = "Artboard";
