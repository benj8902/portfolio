"use client";

import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { useTheme } from "next-themes";
import { useDeviceTilt } from "@/hooks/use-device-tilt";
import { NodeGraph } from "./node-graph-scene";

const PALETTE = {
  dark: { accent: "#f2a33c", pass: "#5ee6a5", line: "#5b6670" },
  light: { accent: "#b5761e", pass: "#1f8f5f", line: "#8c8370" },
};

export default function HeroCanvas() {
  const tiltRef = useDeviceTilt();
  const { resolvedTheme } = useTheme();
  const palette = resolvedTheme === "light" ? PALETTE.light : PALETTE.dark;

  const nodeCount = useMemo(() => {
    if (typeof window === "undefined") return 22;
    return window.innerWidth < 768 ? 14 : 24;
  }, []);

  const dpr = useMemo((): [number, number] => {
    if (typeof window === "undefined") return [1, 1.5];
    return window.innerWidth < 768 ? [1, 1] : [1, 1.75];
  }, []);

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={0.6} />
      <NodeGraph
        nodeCount={nodeCount}
        accentColor={palette.accent}
        passColor={palette.pass}
        lineColor={palette.line}
        tiltRef={tiltRef}
      />
    </Canvas>
  );
}
