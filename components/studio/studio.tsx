"use client";

import * as React from "react";
import { useDropzone } from "react-dropzone";

import { ControlsPanel } from "@/components/studio/controls-panel";
import { PreviewPanel } from "@/components/studio/preview-panel";
import { useElementSize } from "@/hooks/use-element-size";
import { usePasteImage } from "@/hooks/use-paste-image";
import { exportNodeAsPng } from "@/lib/studio/export";
import { getArtboardSize } from "@/lib/studio/layout";
import { useStudioStore } from "@/lib/studio/store";
import { getTemplate } from "@/lib/studio/templates";
import { clamp } from "@/lib/studio/ui";

export function Studio() {
  const {
    imageUrl,
    fileName,
    imageSize,
    templateId,
    gradientId,
    fit,
    canvasMode,
    repositionEnabled,
    cropByTemplate,
    padding,
    radius,
    shadow,
    outputScale,
    setImageFile,
    clearImage,
    setTemplateId,
    setGradientId,
    setFit,
    setCanvasMode,
    setRepositionEnabled,
    setCropForTemplate,
    setZoomForTemplate,
    resetPositionForTemplate,
    setPadding,
    setRadius,
    setShadow,
    setOutputScale,
  } = useStudioStore();

  const template = getTemplate(templateId);
  const { ref: previewWrapRef, size: previewWrapSize } =
    useElementSize<HTMLDivElement>();
  const artboardRef = React.useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = React.useState(false);

  const artboardSize = React.useMemo(() => {
    return getArtboardSize({
      template,
      canvasMode,
      imageSize,
      padding,
    });
  }, [canvasMode, imageSize, padding, template]);

  const cropState = cropByTemplate[templateId];

  const previewScale = React.useMemo(() => {
    const w = previewWrapSize.width;
    if (!w) return 1;
    const s = w / artboardSize.width;
    return clamp(s, 0.2, 1);
  }, [artboardSize.width, previewWrapSize.width]);

  const onDrop = React.useCallback(
    (files: File[]) => {
      const f = files[0];
      if (!f) return;
      setImageFile(f);
    },
    [setImageFile],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
    noClick: Boolean(imageUrl),
  });

  usePasteImage(
    React.useCallback((file: File) => setImageFile(file), [setImageFile]),
  );

  const canExport = Boolean(imageUrl) && !isExporting;

  const onDownload = React.useCallback(async () => {
    if (!imageUrl) return;
    const node = artboardRef.current;
    if (!node) return;

    setIsExporting(true);
    try {
      const safeName = (fileName ?? "screenshot")
        .replace(/\.[a-z0-9]+$/i, "")
        .replace(/[^a-z0-9-_]+/gi, "-")
        .replace(/-+/g, "-")
        .replace(/^-/g, "")
        .slice(0, 60);

      await exportNodeAsPng(node, {
        fileName: `${safeName || "prettify-shot"}.png`,
        width: artboardSize.width,
        height: artboardSize.height,
        scale: outputScale,
      });
    } finally {
      setIsExporting(false);
    }
  }, [
    artboardSize.height,
    artboardSize.width,
    fileName,
    imageUrl,
    outputScale,
  ]);

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="order-1 lg:order-2">
          <PreviewPanel
            rootProps={getRootProps()}
            isDragActive={isDragActive}
            onChooseFile={open}
            previewWrapRef={previewWrapRef}
            previewScale={previewScale}
            imageUrl={imageUrl}
            template={template}
            artboardSize={artboardSize}
            gradientId={gradientId}
            padding={padding}
            radius={radius}
            shadow={shadow}
            fit={fit}
            repositionEnabled={repositionEnabled}
            crop={cropState.crop}
            zoom={cropState.zoom}
            onCropChange={(crop) => setCropForTemplate(templateId, crop)}
            onZoomChange={(zoom) => setZoomForTemplate(templateId, zoom)}
            artboardRef={artboardRef}
          />
      </div>

      <div className="order-2 lg:order-1">
          <ControlsPanel
            canExport={canExport}
            isExporting={isExporting}
            fileName={fileName}
            onUploadClick={open}
            onDownload={onDownload}
            onReset={clearImage}
            templateId={templateId}
            onTemplateIdChange={setTemplateId}
            showBackground={template.usesBackground}
            gradientId={gradientId}
            onGradientIdChange={setGradientId}
            fit={fit}
            onFitChange={setFit}
            canvasMode={canvasMode}
            onCanvasModeChange={setCanvasMode}
            repositionEnabled={repositionEnabled}
            onRepositionEnabledChange={setRepositionEnabled}
            onResetPosition={() => resetPositionForTemplate(templateId)}
            padding={padding}
            onPaddingChange={setPadding}
            radius={radius}
            onRadiusChange={setRadius}
            shadow={shadow}
            onShadowChange={setShadow}
            outputScale={outputScale}
            onOutputScaleChange={setOutputScale}
          />
      </div>

      <input {...getInputProps()} />
    </div>
  );
}
