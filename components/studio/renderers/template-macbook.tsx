/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import {
  type FitMode,
  type TemplateConfig,
} from "@/lib/studio/templates";

export function TemplateMacBookMockup(props: {
  template: TemplateConfig;
  imageUrl: string;
  fit: FitMode;
  padding: number;
  radius: number;
}) {
  const fitClass = props.fit === "cover" ? "object-cover" : "object-contain";

  return (
    <div className="absolute inset-0" style={{ padding: props.padding }}>
      <div className="relative h-full w-full">
        {props.template.screenRect && (
          <div
            className="absolute overflow-hidden"
            style={{
              left: `${props.template.screenRect.x * 100}%`,
              top: `${props.template.screenRect.y * 100}%`,
              width: `${props.template.screenRect.width * 100}%`,
              height: `${props.template.screenRect.height * 100}%`,
              borderRadius: 14,
            }}
          >
            <img
              alt="Screenshot"
              src={props.imageUrl}
              className={cn("h-full w-full", fitClass)}
            />
          </div>
        )}

        <img
          alt="MacBook mockup"
          src={props.template.overlaySrc ?? ""}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  );
}
