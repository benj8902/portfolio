"use client";

import { useEffect, useRef } from "react";

export type TiltRef = { x: number; y: number };

/**
 * Best-effort device-tilt tracking for phones. Writes into a ref (no re-renders) so it can
 * be read inside a useFrame loop. Silently does nothing where deviceorientation isn't
 * available or requires an explicit permission prompt we haven't triggered (iOS Safari) —
 * pointer/touch-drag reactivity on the scene still covers that case.
 */
export function useDeviceTilt(): React.RefObject<TiltRef> {
  const tilt = useRef<TiltRef>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
      return;
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const beta = event.beta ?? 0; // front-back tilt, -180..180
      const gamma = event.gamma ?? 0; // left-right tilt, -90..90
      tilt.current.x = Math.max(-1, Math.min(1, gamma / 45));
      tilt.current.y = Math.max(-1, Math.min(1, (beta - 45) / 45));
    };

    window.addEventListener("deviceorientation", handleOrientation);
    return () => window.removeEventListener("deviceorientation", handleOrientation);
  }, []);

  return tilt;
}
