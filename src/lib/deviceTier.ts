export type VisualTier = 'high' | 'mid' | 'static';

export interface DeviceCapabilitiesInput {
  prefersReducedMotion: boolean;
  webglAvailable: boolean;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  saveData?: boolean;
  viewportWidth?: number;
}

/**
 * Determines the visual fidelity tier for the hero experience:
 * - 'static': low-power device, reduced motion preference, save-data, or no WebGL.
 * - 'mid': mobile / constrained laptop with WebGL enabled (lower DPR, simpler motion).
 * - 'high': capable desktop device with WebGL enabled.
 */
export function resolveVisualTier(input: DeviceCapabilitiesInput): VisualTier {
  if (input.prefersReducedMotion || !input.webglAvailable || input.saveData) {
    return 'static';
  }

  const cores = input.hardwareConcurrency ?? 4;
  const memory = input.deviceMemory ?? 4;
  const width = input.viewportWidth ?? 1280;

  if (cores <= 2 || memory <= 2) {
    return 'static';
  }

  if (cores <= 4 || memory <= 4 || width < 960) {
    return 'mid';
  }

  return 'high';
}

export function detectSoftwareRenderer(gl: WebGL2RenderingContext | WebGLRenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) ?? '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);
  } catch {
    return false;
  }
}

export function probeWebGL(): { available: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: false };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;

    if (!gl) {
      return { available: false, isSoftwareGl: false };
    }

    const isSoftwareGl = detectSoftwareRenderer(gl);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { available: true, isSoftwareGl };
  } catch {
    return { available: false, isSoftwareGl: false };
  }
}

export function getClientVisualTier(): { tier: VisualTier; isSoftwareGl: boolean } {
  if (typeof window === 'undefined') {
    return { tier: 'static', isSoftwareGl: false };
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (prefersReducedMotion || nav.connection?.saveData) {
    return { tier: 'static', isSoftwareGl: false };
  }

  const webgl = probeWebGL();
  const tier = resolveVisualTier({
    prefersReducedMotion,
    webglAvailable: webgl.available,
    hardwareConcurrency: navigator.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    saveData: nav.connection?.saveData,
    viewportWidth: window.innerWidth,
  });

  return { tier, isSoftwareGl: webgl.isSoftwareGl };
}

export function getAdaptivePixelRatio(tier: VisualTier, isSoftwareGl: boolean, devicePixelRatio = 1): number {
  if (isSoftwareGl || tier === 'static') return 1;
  if (tier === 'mid') return Math.min(devicePixelRatio, 1.35);
  return Math.min(devicePixelRatio, 1.75);
}
