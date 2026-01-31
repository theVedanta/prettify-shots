"use client";

import { create } from "zustand";
import type {
  FitMode,
  GradientId,
  ShadowPreset,
  TemplateId,
} from "@/lib/studio/templates";

type StudioState = {
  imageUrl: string | null;
  fileName: string | null;

  templateId: TemplateId;
  gradientId: GradientId;
  fit: FitMode;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
  outputScale: 1 | 2 | 3;

  setImageFile: (file: File) => void;
  clearImage: () => void;
  setTemplateId: (id: TemplateId) => void;
  setGradientId: (id: GradientId) => void;
  setFit: (fit: FitMode) => void;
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

  templateId: "macos-window",
  gradientId: "fjord",
  fit: "cover",
  padding: 96,
  radius: 22,
  shadow: "mid",
  outputScale: 2,

  setImageFile: (file) => {
    const prev = get().imageUrl;
    if (prev) URL.revokeObjectURL(prev);

    set({
      imageUrl: createObjectUrl(file),
      fileName: file.name,
    });
  },
  clearImage: () => {
    const prev = get().imageUrl;
    if (prev) URL.revokeObjectURL(prev);
    set({ imageUrl: null, fileName: null });
  },
  setTemplateId: (templateId) => set({ templateId }),
  setGradientId: (gradientId) => set({ gradientId }),
  setFit: (fit) => set({ fit }),
  setPadding: (padding) => set({ padding }),
  setRadius: (radius) => set({ radius }),
  setShadow: (shadow) => set({ shadow }),
  setOutputScale: (outputScale) => set({ outputScale }),
}));
