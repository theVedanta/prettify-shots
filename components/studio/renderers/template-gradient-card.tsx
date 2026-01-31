import { cn } from "@/lib/utils";
import {
  shadowClass,
  type FitMode,
  type ShadowPreset,
} from "@/lib/studio/templates";
import { PositionableImage } from "@/components/studio/renderers/positionable-image";

export function TemplateGradientCard(props: {
  imageUrl: string;
  fit: FitMode;
  repositionEnabled: boolean;
  crop: { x: number; y: number };
  zoom: number;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
}) {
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
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ borderRadius: r + 18 }}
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
        <div
          className="pointer-events-none absolute inset-0 ring-1 ring-white/20"
          style={{ borderRadius: r + 18 }}
        />
      </div>
    </div>
  );
}
