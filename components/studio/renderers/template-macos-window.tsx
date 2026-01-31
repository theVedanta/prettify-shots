/* eslint-disable @next/next/no-img-element */

import { TrafficLights } from "@/components/studio/renderers/traffic-lights";
import { cn } from "@/lib/utils";
import {
  shadowClass,
  type FitMode,
  type ShadowPreset,
} from "@/lib/studio/templates";

export function TemplateMacOSWindow(props: {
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
          "relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,rgba(25,27,31,0.92),rgba(12,13,15,0.92))] ring-1 ring-white/10",
          shadowClass(props.shadow),
        )}
        style={{ borderRadius: r + 22 }}
      >
        <div className="absolute inset-x-0 top-0 flex h-14 items-center justify-between p-10">
          <TrafficLights />
          <div className="text-xl font-medium tracking-tight text-white/70">
            Screenshot
          </div>
          <div className="w-12" />
        </div>
        <div className="absolute left-0 right-0 top-14 bottom-0 p-4">
          <div
            className="relative h-full w-full overflow-hidden bg-black/25 ring-1 ring-white/10"
            style={{ borderRadius: r + 14 }}
          >
            <img
              alt="Screenshot"
              src={props.imageUrl}
              className={cn("absolute inset-0 h-full w-full", fitClass)}
              style={{ borderRadius: r + 14 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
