"use client";

import { create } from "zustand";
import type {
  CanvasMode,
  FitMode,
  GradientId,
  ShadowPreset,
  TemplateId,
} from "@/lib/studio/templates";
import { DEFAULT_CROP_BY_TEMPLATE, type ImageSize } from "@/lib/studio/layout";

type StudioState = {
  imageUrl: string | null;
  fileName: string | null;
  imageSize: ImageSize | null;

  templateId: TemplateId;
  gradientId: GradientId;
  fit: FitMode;
  canvasMode: CanvasMode;
  repositionEnabled: boolean;
  cropByTemplate: Record<TemplateId, { crop: { x: number; y: number }; zoom: number }>;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
  outputScale: 1 | 2 | 3;

  setImageFile: (file: File) => void;
  clearImage: () => void;
  setTemplateId: (id: TemplateId) => void;
  setGradientId: (id: GradientId) => void;
  setFit: (fit: FitMode) => void;
  setCanvasMode: (mode: CanvasMode) => void;
  setRepositionEnabled: (enabled: boolean) => void;
  setCropForTemplate: (templateId: TemplateId, crop: { x: number; y: number }) => void;
  setZoomForTemplate: (templateId: TemplateId, zoom: number) => void;
  resetPositionForTemplate: (templateId: TemplateId) => void;
  setPadding: (padding: number) => void;
  setRadius: (radius: number) => void;
  setShadow: (shadow: ShadowPreset) => void;
  setOutputScale: (scale: 1 | 2 | 3) => void;
};

function createObjectUrl(file: File): string {
  return URL.createObjectURL(file);
}

export const useStudioStore = create<StudioState>((set, get) => ({
  imageUrl: null,
  fileName: null,
  imageSize: null,

  templateId: "macos-window",
  gradientId: "fjord",
  fit: "cover",
  canvasMode: "fixed",
  repositionEnabled: false,
  cropByTemplate: DEFAULT_CROP_BY_TEMPLATE,
  padding: 96,
  radius: 22,
  shadow: "mid",
  outputScale: 2,

  setImageFile: (file) => {
    const prev = get().imageUrl;
    if (prev) URL.revokeObjectURL(prev);

    const url = createObjectUrl(file);

    set({
      imageUrl: url,
      fileName: file.name,
      imageSize: null,
      cropByTemplate: DEFAULT_CROP_BY_TEMPLATE,
    });

    const img = new Image();
    img.onload = () => {
      if (get().imageUrl !== url) return;
      set({ imageSize: { width: img.naturalWidth, height: img.naturalHeight } });
    };
    img.onerror = () => {
      if (get().imageUrl !== url) return;
      set({ imageSize: null });
    };
    img.src = url;
  },
  clearImage: () => {
    const prev = get().imageUrl;
    if (prev) URL.revokeObjectURL(prev);
    set({
      imageUrl: null,
      fileName: null,
      imageSize: null,
      cropByTemplate: DEFAULT_CROP_BY_TEMPLATE,
    });
  },
  setTemplateId: (templateId) => set({ templateId }),
  setGradientId: (gradientId) => set({ gradientId }),
  setFit: (fit) => set({ fit }),
  setCanvasMode: (canvasMode) => set({ canvasMode }),
  setRepositionEnabled: (repositionEnabled) => set({ repositionEnabled }),
  setCropForTemplate: (templateId, crop) =>
    set((s) => ({
      cropByTemplate: {
        ...s.cropByTemplate,
        [templateId]: { ...s.cropByTemplate[templateId], crop },
      },
    })),
  setZoomForTemplate: (templateId, zoom) =>
    set((s) => ({
      cropByTemplate: {
        ...s.cropByTemplate,
        [templateId]: { ...s.cropByTemplate[templateId], zoom },
      },
    })),
  resetPositionForTemplate: (templateId) =>
    set((s) => ({
      cropByTemplate: {
        ...s.cropByTemplate,
        [templateId]: DEFAULT_CROP_BY_TEMPLATE[templateId],
      },
    })),
  setPadding: (padding) => set({ padding }),
  setRadius: (radius) => set({ radius }),
  setShadow: (shadow) => set({ shadow }),
  setOutputScale: (outputScale) => set({ outputScale }),
}));
