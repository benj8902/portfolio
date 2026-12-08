"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

let cached: boolean | null = null;

function getSnapshot() {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = Boolean(gl);
  } catch {
    cached = false;
  }
  return cached;
}

/** Best-effort check for WebGL availability. Server/first-paint snapshot defaults to false. */
export function useWebglSupport(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
