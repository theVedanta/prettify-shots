/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import {
  shadowClass,
  type FitMode,
  type ShadowPreset,
} from "@/lib/studio/templates";

export function TemplateGradientCard(props: {
  imageUrl: string;
  fit: FitMode;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
}) {
  const fitClass = props.fit === "cover" ? "object-cover" : "object-contain";
  const r = props.radius;

  return (
    <div className="absolute inset-0" style={{ padding: props.padding }}>
      <div
        className={cn(
          "relative h-full w-full overflow-hidden bg-white/10 ring-1 ring-black/10",
          shadowClass(props.shadow),
        )}
        style={{ borderRadius: r + 18 }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
        <img
          alt="Screenshot"
          src={props.imageUrl}
          className={cn("absolute inset-0 h-full w-full", fitClass)}
          style={{ borderRadius: r + 18 }}
        />
        <div
          className="pointer-events-none absolute inset-0 ring-1 ring-white/20"
          style={{ borderRadius: r + 18 }}
        />
      </div>
    </div>
  );
}
