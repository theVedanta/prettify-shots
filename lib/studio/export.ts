"use client";

import { domToBlob, waitUntilLoad } from "modern-screenshot";

export async function exportNodeAsPng(
  node: HTMLElement,
  opts: {
    fileName: string;
    width: number;
    height: number;
    scale: number;
  },
): Promise<void> {
  await waitUntilLoad(node);

  const blob = await domToBlob(node, {
    type: "image/png",
    backgroundColor: null,
    width: opts.width,
    height: opts.height,
    scale: opts.scale,
    style: {
      transform: "none",
    },
  });

  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement("a");
    a.href = url;
    a.download = opts.fileName;
    a.click();
  } finally {
    URL.revokeObjectURL(url);
  }
}
