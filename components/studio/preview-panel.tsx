"use client";

/* eslint-disable react-hooks/refs */

import * as React from "react";
import type { DropzoneRootProps } from "react-dropzone";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Artboard } from "@/components/studio/renderers/artboard";
import { cn } from "@/lib/utils";
import type { CanvasSize } from "@/lib/studio/layout";
import type {
  FitMode,
  GradientId,
  ShadowPreset,
  TemplateConfig,
} from "@/lib/studio/templates";

export function PreviewPanel(props: {
  rootProps: DropzoneRootProps;
  isDragActive: boolean;
  onChooseFile: () => void;
  previewWrapRef: React.Ref<HTMLDivElement>;
  previewScale: number;

  imageUrl: string | null;
  template: TemplateConfig;
  artboardSize: CanvasSize;
  gradientId: GradientId;
  padding: number;
  radius: number;
  shadow: ShadowPreset;
  fit: FitMode;
  repositionEnabled: boolean;
  crop: { x: number; y: number };
  zoom: number;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  artboardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { template, previewScale } = props;

  return (
    <Card className="p-4">
      <div
        {...props.rootProps}
        className={cn(
          "group relative rounded-xl border border-dashed p-4 transition-colors",
          props.isDragActive
            ? "border-primary/60 bg-primary/5"
            : "border-border/70 hover:border-border",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold tracking-tight">Preview</div>
            <div className="text-muted-foreground mt-1 text-xs">
              Drop anywhere here. Export uses full resolution.
            </div>
          </div>
          {!props.imageUrl && (
            <Button
              variant="secondary"
              size="sm"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                props.onChooseFile();
              }}
            >
              Choose file
            </Button>
          )}
        </div>

        <div className="mt-4" ref={props.previewWrapRef}>
          {!props.imageUrl ? (
            <div className="grid place-items-center rounded-lg bg-muted/30 py-20 text-center">
              <div className="max-w-sm">
                <div className="text-sm font-medium">
                  Paste or drop a screenshot
                </div>
                <div className="text-muted-foreground mt-2 text-xs">
                  Tip: click “Upload” or press Cmd/Ctrl+V after copying an
                  image.
                </div>
              </div>
            </div>
           ) : (
             <div
               className="relative mx-auto"
               style={{
                 width: props.artboardSize.width * previewScale,
                 height: props.artboardSize.height * previewScale,
               }}
             >
               <div
                 className="absolute left-0 top-0 origin-top-left"
                 style={{ transform: `scale(${previewScale})` }}
               >
                 <Artboard
                   ref={props.artboardRef}
                   template={template}
                   imageUrl={props.imageUrl}
                   width={props.artboardSize.width}
                   height={props.artboardSize.height}
                   gradientId={props.gradientId}
                   padding={props.padding}
                   radius={props.radius}
                   shadow={props.shadow}
                   fit={props.fit}
                   repositionEnabled={props.repositionEnabled}
                   crop={props.crop}
                   zoom={props.zoom}
                   onCropChange={props.onCropChange}
                   onZoomChange={props.onZoomChange}
                 />
               </div>
             </div>
           )}
        </div>
      </div>
    </Card>
  );
}
