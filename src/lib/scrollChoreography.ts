export interface LayerPose {
  y: number;
  x: number;
  z: number;
  rotY: number;
  rotX: number;
}

export interface CameraPose {
  x: number;
  y: number;
  z: number;
  lookY: number;
}

export type ChoreographyStage = 0 | 1 | 2 | 3;

export interface SculpturePose {
  layers: [LayerPose, LayerPose, LayerPose, LayerPose];
  groupRotY: number;
  groupRotX: number;
  groupY: number;
  separation: number;
  camera: CameraPose;
  stage: ChoreographyStage;
  activeLayerIndex: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
}

/**
 * Refined four-stage architectural 3D choreography:
 * Stage 1 (0.00 - 0.18): Hero Composition — poised 3/4 view, coherent graphite stack.
 * Stage 2 (0.18 - 0.48): Controlled Depth — calm camera glide & disciplined vertical separation.
 * Stage 3 (0.48 - 0.78): Service Reveal — gentle perspective tilt reveals individual interfaces.
 * Stage 4 (0.78 - 1.00): Reassembly — layers settle smoothly back into a unified monolith.
 */
export function computeSculpturePose(
  rawProgress: number,
  pointerX = 0,
  pointerY = 0,
  intensity = 1
): SculpturePose {
  const p = clamp01(rawProgress);
  const px = Math.max(-1, Math.min(1, Number.isFinite(pointerX) ? pointerX : 0));
  const py = Math.max(-1, Math.min(1, Number.isFinite(pointerY) ? pointerY : 0));

  // Smooth bell curve: tight monolithic stack -> disciplined separation -> reassembled monolith
  const openIn = smoothstep(0.12, 0.48, p);
  const reassemble = smoothstep(0.74, 0.98, p);
  const revealFactor = Math.max(0, openIn - reassemble);

  // Subtle architectural breathing gap even at rest (0.20), disciplined max gap (0.50)
  const separation = (0.2 + revealFactor * 0.3) * (0.85 + 0.15 * intensity);

  // Restrained micro-step on Z/X — preserves crisp monolithic silhouette
  const stepX = revealFactor * 0.09 * intensity;
  const stepZ = revealFactor * 0.08 * intensity;

  const baseOffsets = [-1.5, -0.5, 0.5, 1.5] as const;
  const layers: [LayerPose, LayerPose, LayerPose, LayerPose] = [
    {
      y: baseOffsets[0] * separation,
      x: -stepX * 1.5,
      z: -stepZ * 1.2,
      rotY: -0.018 * revealFactor,
      rotX: 0,
    },
    {
      y: baseOffsets[1] * separation,
      x: -stepX * 0.5,
      z: -stepZ * 0.4,
      rotY: -0.006 * revealFactor,
      rotX: 0,
    },
    {
      y: baseOffsets[2] * separation,
      x: stepX * 0.5,
      z: stepZ * 0.4,
      rotY: 0.006 * revealFactor,
      rotX: 0,
    },
    {
      y: baseOffsets[3] * separation,
      x: stepX * 1.5,
      z: stepZ * 1.2,
      rotY: 0.018 * revealFactor,
      rotX: 0,
    },
  ];

  // Calm three-quarter editorial orientation with subtle pointer parallax only
  const groupRotY = -0.62 + smoothstep(0.08, 0.88, p) * 0.24 * intensity + px * 0.06 * intensity;
  const groupRotX = 0.24 - revealFactor * 0.07 * intensity + py * 0.035 * intensity;
  const groupY = (0.02 - smoothstep(0, 1, p) * 0.06) * intensity;

  // Measured camera glide (no aggressive zoom or sudden jumps)
  const camera: CameraPose = {
    x: 0.42 - revealFactor * 0.22 * intensity,
    y: 2.08 - revealFactor * 0.24 * intensity + reassemble * 0.06 * intensity,
    z: 6.75 - revealFactor * 0.28 * intensity,
    lookY: -0.04 - revealFactor * 0.02 * intensity,
  };

  let stage: ChoreographyStage = 0;
  if (p >= 0.78) stage = 3;
  else if (p >= 0.48) stage = 2;
  else if (p >= 0.18) stage = 1;

  // Cycle active discipline smoothly across Stage 2-3 (0=Website..3=SEO mapped top-down)
  const normalizedReveal = clamp01((p - 0.18) / 0.62);
  const activeLayerIndex = Math.min(3, Math.floor(normalizedReveal * 4));

  return {
    layers,
    groupRotY,
    groupRotX,
    groupY,
    separation,
    camera,
    stage,
    activeLayerIndex,
  };
}

/**
 * Frame-rate independent exponential damping.
 */
export function dampScalar(current: number, target: number, lambda: number, dt: number): number {
  const safeDt = Math.max(0, Math.min(0.1, dt));
  return current + (target - current) * (1 - Math.exp(-lambda * safeDt));
}
