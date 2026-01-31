export type TemplateId = "gradient" | "macos-window" | "macbook";

export type FitMode = "cover" | "contain";

export type CanvasMode = "fixed" | "fit-to-image";

export type ShadowPreset = "soft" | "mid" | "strong";

export type GradientId =
  | "daybreak"
  | "citrus"
  | "fjord"
  | "aurora"
  | "ember"
  | "paper";

export type GradientPreset = {
  id: GradientId;
  name: string;
  css: string;
};

export const GRADIENTS: GradientPreset[] = [
  {
    id: "daybreak",
    name: "Daybreak",
    css: "linear-gradient(135deg, oklch(0.92 0.06 205), oklch(0.94 0.06 95))",
  },
  {
    id: "citrus",
    name: "Citrus",
    css: "linear-gradient(135deg, oklch(0.94 0.10 90), oklch(0.90 0.12 40))",
  },
  {
    id: "fjord",
    name: "Fjord",
    css: "linear-gradient(135deg, oklch(0.78 0.10 220), oklch(0.55 0.08 260))",
  },
  {
    id: "aurora",
    name: "Aurora",
    css: "linear-gradient(135deg, oklch(0.86 0.12 150), oklch(0.78 0.12 200))",
  },
  {
    id: "ember",
    name: "Ember",
    css: "linear-gradient(135deg, oklch(0.86 0.12 35), oklch(0.68 0.16 20))",
  },
  {
    id: "paper",
    name: "Paper",
    css: "linear-gradient(180deg, oklch(0.98 0 0), oklch(0.95 0.01 285))",
  },
];

export type TemplateConfig = {
  id: TemplateId;
  name: string;
  base: { width: number; height: number };
  kind: "css" | "mockup";
  usesBackground: boolean;
  overlaySrc?: string;
  screenRect?: { x: number; y: number; width: number; height: number };
};

const MACBOOK_BASE = {
  width: 2000,
  height: 1300,
};

export const TEMPLATES: TemplateConfig[] = [
  {
    id: "gradient",
    name: "Gradient Card",
    base: { width: 1800, height: 1125 },
    kind: "css",
    usesBackground: true,
  },
  {
    id: "macos-window",
    name: "macOS Window",
    base: { width: 1800, height: 1125 },
    kind: "css",
    usesBackground: true,
  },
  {
    id: "macbook",
    name: "MacBook Mockup",
    base: MACBOOK_BASE,
    kind: "mockup",
    usesBackground: true,
    overlaySrc: "/mockups/macbook.png",
    // Approximate screen rect (fractional). Adjustable later if needed.
    screenRect: {
      x: 0.105,
      y: 0.03,
      width: 0.79,
      height: 0.85,
    },
  },
];

export function getTemplate(id: TemplateId): TemplateConfig {
  const t = TEMPLATES.find((x) => x.id === id);
  return t ?? TEMPLATES[0]!;
}

export function getGradient(id: GradientId): GradientPreset {
  const g = GRADIENTS.find((x) => x.id === id);
  return g ?? GRADIENTS[0]!;
}

export function shadowClass(preset: ShadowPreset): string {
  switch (preset) {
    case "soft":
      return "shadow-[0_20px_60px_rgba(0,0,0,0.22)]";
    case "mid":
      return "shadow-[0_30px_90px_rgba(0,0,0,0.28)]";
    case "strong":
      return "shadow-[0_40px_120px_rgba(0,0,0,0.34)]";
    default:
      return "shadow-[0_20px_60px_rgba(0,0,0,0.22)]";
  }
}
