/* eslint-disable @next/next/no-img-element */

"use client";

import * as React from "react";
import Cropper from "react-easy-crop";

import { useElementSize } from "@/hooks/use-element-size";
import { cn } from "@/lib/utils";
import type { FitMode } from "@/lib/studio/templates";

export function PositionableImage(props: {
  imageUrl: string;
  fit: FitMode;
  enabled: boolean;
  crop: { x: number; y: number };
  zoom: number;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  className?: string;
}) {
  const { ref, size } = useElementSize<HTMLDivElement>();

  const objectFit = props.fit === "contain" ? "contain" : "cover";

  return (
    <div ref={ref} className={cn("relative h-full w-full", props.className)}>
      {!props.enabled || !size.width || !size.height ? (
        <img
          alt="Screenshot"
          src={props.imageUrl}
          className={cn(
            "absolute inset-0 h-full w-full",
            props.fit === "cover" ? "object-cover" : "object-contain",
          )}
        />
      ) : (
        <Cropper
          image={props.imageUrl}
          crop={props.crop}
          zoom={props.zoom}
          onCropChange={(c) => props.onCropChange({ x: c.x, y: c.y })}
          onZoomChange={(z) => props.onZoomChange(z)}
          cropSize={{ width: size.width, height: size.height }}
          aspect={size.width / size.height}
          objectFit={objectFit}
          showGrid={false}
          restrictPosition={true}
          zoomWithScroll={true}
          minZoom={1}
          maxZoom={6}
        />
      )}
    </div>
  );
}
