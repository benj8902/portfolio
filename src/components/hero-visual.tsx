"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useWebglSupport } from "@/hooks/use-webgl-support";
import { HeroFallback } from "./three/hero-fallback";

const HeroCanvas = dynamic(() => import("./three/hero-canvas"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

export function HeroVisual() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebglSupport();

  if (reducedMotion || !webglSupported) {
    return <HeroFallback />;
  }

  return <HeroCanvas />;
}
