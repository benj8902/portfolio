"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { TiltRef } from "@/hooks/use-device-tilt";

type NodeGraphProps = {
  nodeCount: number;
  accentColor: string;
  passColor: string;
  lineColor: string;
  tiltRef: React.RefObject<TiltRef>;
};

type Vec3 = [number, number, number];

function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGraph(nodeCount: number) {
  const random = mulberry32(1337);
  const positions: Vec3[] = Array.from({ length: nodeCount }, () => [
    (random() - 0.5) * 9,
    (random() - 0.5) * 5,
    (random() - 0.5) * 3.2,
  ]);

  const adjacency: number[][] = Array.from({ length: nodeCount }, () => []);
  const edgeSet = new Set<string>();

  for (let i = 0; i < nodeCount; i++) {
    const distances = positions
      .map((p, j) => ({ j, d: j === i ? Infinity : dist(positions[i], p) }))
      .sort((a, b) => a.d - b.d);
    const neighborCount = 2 + Math.floor(random() * 2);
    for (let k = 0; k < neighborCount; k++) {
      const j = distances[k].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        adjacency[i].push(j);
        adjacency[j].push(i);
      }
    }
  }

  const edges = Array.from(edgeSet).map((key) => key.split("-").map(Number) as [number, number]);

  // Walk a path through the graph for the pulse to travel, revisiting is fine — it just
  // needs to look like a run, not be a perfect Hamiltonian path.
  const pathLength = Math.min(9, nodeCount);
  const path: number[] = [0];
  let current = 0;
  const visited = new Set([0]);
  for (let step = 0; step < pathLength - 1; step++) {
    const neighbors = adjacency[current];
    const unvisited = neighbors.filter((n) => !visited.has(n));
    const next = unvisited.length > 0 ? unvisited[Math.floor(random() * unvisited.length)] : neighbors[Math.floor(random() * neighbors.length)];
    path.push(next);
    visited.add(next);
    current = next;
  }

  return { positions, edges, path };
}

function dist(a: Vec3, b: Vec3) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

const PULSE_DURATION = 5.5;
const PULSE_PAUSE = 1.2;
const PULSE_CYCLE = PULSE_DURATION + PULSE_PAUSE;

export function NodeGraph({ nodeCount, accentColor, passColor, lineColor, tiltRef }: NodeGraphProps) {
  const { positions, edges, path } = useMemo(() => buildGraph(nodeCount), [nodeCount]);
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);
  const nodeRefs = useRef<THREE.Mesh[]>([]);
  const pointerWorld = useRef(new THREE.Vector3(1000, 1000, 0));
  const { viewport } = useThree();

  const edgeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const verts = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      verts.set([...positions[a], ...positions[b]], i * 6);
    });
    geometry.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    return geometry;
  }, [edges, positions]);

  const nodeMaterials = useMemo(
    () =>
      positions.map(
        () =>
          new THREE.MeshStandardMaterial({
            color: accentColor,
            emissive: accentColor,
            emissiveIntensity: 0.25,
            roughness: 0.35,
            metalness: 0.4,
          }),
      ),
    [positions, accentColor],
  );

  const pulseColorAccent = useMemo(() => new THREE.Color(accentColor), [accentColor]);
  const pulseColorPass = useMemo(() => new THREE.Color(passColor), [passColor]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Gentle whole-scene drift + pointer/tilt-driven parallax (no React state involved).
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.22 + tiltRef.current.x * 0.35;
      const targetRotX = -state.pointer.y * 0.14 + tiltRef.current.y * 0.25;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 2.2);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 2.2);
      groupRef.current.rotation.z = Math.sin(t * 0.05) * 0.03;
    }

    // Project pointer into the scene's z=0 plane for node-proximity glow.
    pointerWorld.current.set(state.pointer.x * viewport.width * 0.5, state.pointer.y * viewport.height * 0.5, 0);

    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const material = nodeMaterials[i];
      const d = mesh.position.distanceTo(pointerWorld.current);
      const proximity = Math.max(0, 1 - d / 2.6);
      const baseGlow = 0.22 + proximity * 1.1;
      material.emissiveIntensity += (baseGlow - material.emissiveIntensity) * Math.min(1, delta * 6);
      const scale = 1 + proximity * 0.35;
      mesh.scale.setScalar(mesh.scale.x + (scale - mesh.scale.x) * Math.min(1, delta * 6));
    });

    // Pulse travel along the precomputed path.
    const cycleT = t % PULSE_CYCLE;
    const segments = path.length - 1;
    if (cycleT < PULSE_DURATION && segments > 0) {
      const progress = cycleT / PULSE_DURATION;
      const segmentFloat = progress * segments;
      const segmentIndex = Math.min(segments - 1, Math.floor(segmentFloat));
      const localT = segmentFloat - segmentIndex;
      const from = positions[path[segmentIndex]];
      const to = positions[path[segmentIndex + 1]];

      if (pulseRef.current) {
        pulseRef.current.visible = true;
        pulseRef.current.position.set(
          from[0] + (to[0] - from[0]) * localT,
          from[1] + (to[1] - from[1]) * localT,
          from[2] + (to[2] - from[2]) * localT,
        );
        const nearEnd = progress > 0.92;
        const material = pulseRef.current.material as THREE.MeshBasicMaterial;
        material.color.copy(nearEnd ? pulseColorPass : pulseColorAccent);
      }
      if (pulseLightRef.current) {
        pulseLightRef.current.position.copy(pulseRef.current?.position ?? pulseLightRef.current.position);
        pulseLightRef.current.color.copy(progress > 0.92 ? pulseColorPass : pulseColorAccent);
        pulseLightRef.current.intensity = 6;
      }

      // Flash the terminal node green right as the pulse arrives ("pass").
      const finalNodeMesh = nodeRefs.current[path[path.length - 1]];
      if (finalNodeMesh && progress > 0.9) {
        const material = finalNodeMesh.material as THREE.MeshStandardMaterial;
        material.color.copy(pulseColorPass);
        material.emissive.copy(pulseColorPass);
        material.emissiveIntensity = 1.6;
      }
    } else {
      if (pulseRef.current) pulseRef.current.visible = false;
      if (pulseLightRef.current) pulseLightRef.current.intensity = 0;
      const finalNodeMesh = nodeRefs.current[path[path.length - 1]];
      if (finalNodeMesh) {
        const material = finalNodeMesh.material as THREE.MeshStandardMaterial;
        material.color.copy(pulseColorAccent);
        material.emissive.copy(pulseColorAccent);
      }
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={lineColor} transparent opacity={0.45} />
      </lineSegments>

      {positions.map((pos, i) => (
        <mesh
          key={i}
          position={pos}
          material={nodeMaterials[i]}
          ref={(mesh) => {
            if (mesh) nodeRefs.current[i] = mesh;
          }}
        >
          <icosahedronGeometry args={[0.1 + (i % 3) * 0.015, 0]} />
        </mesh>
      ))}

      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>
      <pointLight ref={pulseLightRef} distance={3.5} decay={2} />
    </group>
  );
}
