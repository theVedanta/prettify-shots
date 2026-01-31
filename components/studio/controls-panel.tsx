"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  GRADIENTS,
  TEMPLATES,
  type CanvasMode,
  type FitMode,
  type GradientId,
  type ShadowPreset,
  type TemplateId,
} from "@/lib/studio/templates";

function TemplateSelect(props: {
  value: TemplateId;
  onChange: (v: TemplateId) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>Template</Label>
      <Select
        value={props.value}
        onValueChange={(v) => props.onChange(v as TemplateId)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Pick a template" />
        </SelectTrigger>
        <SelectContent>
          {TEMPLATES.map((t) => (
            <SelectItem key={t.id} value={t.id}>
              {t.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function GradientSelect(props: {
  value: GradientId;
  onChange: (v: GradientId) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>Background</Label>
      <Select
        value={props.value}
        onValueChange={(v) => props.onChange(v as GradientId)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Pick a background" />
        </SelectTrigger>
        <SelectContent>
          {GRADIENTS.map((g) => (
            <SelectItem key={g.id} value={g.id}>
              {g.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function FitSelect(props: { value: FitMode; onChange: (v: FitMode) => void }) {
  return (
    <div className="grid gap-2">
      <Label>Fit</Label>
      <Select
        value={props.value}
        onValueChange={(v) => props.onChange(v as FitMode)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="cover">Cover</SelectItem>
          <SelectItem value="contain">Contain</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function CanvasSelect(props: {
  value: CanvasMode;
  onChange: (v: CanvasMode) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label>Canvas</Label>
      <Select
        value={props.value}
        onValueChange={(v) => props.onChange(v as CanvasMode)}
        disabled={props.disabled}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="fixed">Fixed</SelectItem>
          <SelectItem value="fit-to-image">Fit to image</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function RepositionSelect(props: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>Reposition</Label>
      <Select
        value={props.value ? "on" : "off"}
        onValueChange={(v) => props.onChange(v === "on")}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="off">Off</SelectItem>
          <SelectItem value="on">On</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ShadowSelect(props: {
  value: ShadowPreset;
  onChange: (v: ShadowPreset) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>Shadow</Label>
      <Select
        value={props.value}
        onValueChange={(v) => props.onChange(v as ShadowPreset)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="soft">Soft</SelectItem>
          <SelectItem value="mid">Mid</SelectItem>
          <SelectItem value="strong">Strong</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function OutputScaleSelect(props: {
  value: 1 | 2 | 3;
  onChange: (v: 1 | 2 | 3) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>Export scale</Label>
      <Select
        value={String(props.value)}
        onValueChange={(v) => props.onChange(Number(v) as 1 | 2 | 3)}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">1x</SelectItem>
          <SelectItem value="2">2x</SelectItem>
          <SelectItem value="3">3x</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function NumberSelect(props: {
  label: string;
  value: number;
  options: number[];
  onChange: (v: number) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>{props.label}</Label>
      <Select
        value={String(props.value)}
        onValueChange={(v) => props.onChange(Number(v))}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {props.options.map((n) => (
            <SelectItem key={n} value={String(n)}>
              {n}px
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function ControlsPanel(props: {
  canExport: boolean;
  isExporting: boolean;
  fileName: string | null;
  onUploadClick: () => void;
  onDownload: () => void | Promise<void>;
  onReset: () => void;

  templateId: TemplateId;
  onTemplateIdChange: (id: TemplateId) => void;

  showBackground: boolean;
  gradientId: GradientId;
  onGradientIdChange: (id: GradientId) => void;

  fit: FitMode;
  onFitChange: (fit: FitMode) => void;

  canvasMode: CanvasMode;
  onCanvasModeChange: (mode: CanvasMode) => void;

  repositionEnabled: boolean;
  onRepositionEnabledChange: (enabled: boolean) => void;
  onResetPosition: () => void;

  padding: number;
  onPaddingChange: (padding: number) => void;

  radius: number;
  onRadiusChange: (radius: number) => void;

  shadow: ShadowPreset;
  onShadowChange: (shadow: ShadowPreset) => void;

  outputScale: 1 | 2 | 3;
  onOutputScaleChange: (scale: 1 | 2 | 3) => void;
}) {
  const canFitToImage = props.templateId !== "macbook";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold tracking-tight">Controls</div>
          <div className="text-muted-foreground mt-1 text-xs">
            Paste (Cmd/Ctrl+V) or drop an image.
          </div>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={props.onUploadClick}
          type="button"
        >
          Upload
        </Button>
      </div>

      <div className="mt-4 grid gap-4">
        <TemplateSelect
          value={props.templateId}
          onChange={props.onTemplateIdChange}
        />

        {props.showBackground && (
          <GradientSelect
            value={props.gradientId}
            onChange={props.onGradientIdChange}
          />
        )}

        <div className="grid grid-cols-2 gap-3">
          <FitSelect value={props.fit} onChange={props.onFitChange} />
          <CanvasSelect
            value={props.canvasMode}
            onChange={props.onCanvasModeChange}
            disabled={!canFitToImage}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <RepositionSelect
            value={props.repositionEnabled}
            onChange={props.onRepositionEnabledChange}
          />
          <OutputScaleSelect
            value={props.outputScale}
            onChange={props.onOutputScaleChange}
          />
        </div>

        {props.repositionEnabled && (
          <Button
            variant="secondary"
            onClick={props.onResetPosition}
            disabled={props.isExporting}
            type="button"
          >
            Reset position
          </Button>
        )}

        <Separator />

        <div className="grid grid-cols-2 gap-3">
          <NumberSelect
            label="Padding"
            value={props.padding}
            options={[48, 72, 96, 120, 144]}
            onChange={props.onPaddingChange}
          />
          <NumberSelect
            label="Radius"
            value={props.radius}
            options={[12, 16, 22, 28, 34]}
            onChange={props.onRadiusChange}
          />
        </div>

        <ShadowSelect value={props.shadow} onChange={props.onShadowChange} />

        <Separator />

        <div className="flex items-center gap-2">
          <Button
            className="flex-1 border border-primary"
            onClick={props.onDownload}
            disabled={!props.canExport}
            type="button"
          >
            {props.isExporting ? "Exporting…" : "Download PNG"}
          </Button>
          <Button
            variant="secondary"
            className="border border-dashed border-primary text-primary"
            onClick={props.onReset}
            disabled={props.isExporting}
            type="button"
          >
            Reset
          </Button>
        </div>

        {props.fileName && (
          <div className="text-muted-foreground text-xs">{props.fileName}</div>
        )}
      </div>
    </Card>
  );
}
