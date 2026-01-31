/* eslint-disable @next/next/no-img-element */

import { type FitMode, type TemplateConfig } from "@/lib/studio/templates";
import { PositionableImage } from "@/components/studio/renderers/positionable-image";

export function TemplateMacBookMockup(props: {
  template: TemplateConfig;
  imageUrl: string;
  fit: FitMode;
  repositionEnabled: boolean;
  crop: { x: number; y: number };
  zoom: number;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  padding: number;
  radius: number;
}) {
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
            <PositionableImage
              imageUrl={props.imageUrl}
              fit={props.fit}
              enabled={props.repositionEnabled}
              crop={props.crop}
              zoom={props.zoom}
              onCropChange={props.onCropChange}
              onZoomChange={props.onZoomChange}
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
