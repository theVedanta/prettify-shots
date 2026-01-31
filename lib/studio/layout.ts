import type { CanvasMode, TemplateConfig, TemplateId } from "@/lib/studio/templates";

export type ImageSize = { width: number; height: number };
export type CanvasSize = { width: number; height: number };

const MACOS_TITLEBAR_H = 56;
const MACOS_INNER_PAD = 16;

type ArtboardSizeInput = {
  template: TemplateConfig;
  canvasMode: CanvasMode;
  imageSize: ImageSize | null;
  padding: number;
};

function defaultCropStateByTemplate(): Record<TemplateId, { crop: { x: number; y: number }; zoom: number }> {
  return {
    "macos-window": { crop: { x: 0, y: 0 }, zoom: 1 },
    gradient: { crop: { x: 0, y: 0 }, zoom: 1 },
    macbook: { crop: { x: 0, y: 0 }, zoom: 1 },
  };
}

export const DEFAULT_CROP_BY_TEMPLATE = defaultCropStateByTemplate();

export function getArtboardSize(input: ArtboardSizeInput): CanvasSize {
  const base = input.template.base;
  const s = input.imageSize;

  if (input.canvasMode !== "fit-to-image") return base;
  if (!s) return base;

  const pad = Math.max(0, input.padding);

  switch (input.template.id) {
    case "gradient":
      return {
        width: s.width + pad * 2,
        height: s.height + pad * 2,
      };
    case "macos-window": {
      const windowW = s.width + MACOS_INNER_PAD * 2;
      const windowH = s.height + MACOS_TITLEBAR_H + MACOS_INNER_PAD * 2;
      return {
        width: windowW + pad * 2,
        height: windowH + pad * 2,
      };
    }
    case "macbook":
    default:
      return base;
  }
}
