import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildStakdSculpture } from '../three/buildStakdSculpture';
import { computeSculpturePose, dampScalar, type ChoreographyStage } from '../lib/scrollChoreography';
import { getAdaptivePixelRatio, type VisualTier } from '../lib/deviceTier';

interface StakdCanvasProps {
  tier: Exclude<VisualTier, 'static'>;
  isSoftwareGl: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  wakeSignalRef: React.MutableRefObject<(() => void) | null>;
  onPoseUpdate?: (stage: ChoreographyStage, activeLayerIndex: number) => void;
  onReady?: () => void;
  onUnavailable?: () => void;
}

export default function StakdCanvas({
  tier,
  isSoftwareGl,
  scrollProgressRef,
  pointerRef,
  wakeSignalRef,
  onPoseUpdate,
  onReady,
  onUnavailable,
}: StakdCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onReadyRef = useRef(onReady);
  const onUnavailableRef = useRef(onUnavailable);
  const onPoseUpdateRef = useRef(onPoseUpdate);
  onReadyRef.current = onReady;
  onUnavailableRef.current = onUnavailable;
  onPoseUpdateRef.current = onPoseUpdate;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let timeoutId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let isInViewport = true;
    let isTabVisible = document.visibilityState !== 'hidden';
    let lastTimestamp = performance.now();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: tier === 'high' ? 'high-performance' : 'default',
      });
    } catch {
      onUnavailableRef.current?.();
      return;
    }

    const r = renderer;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.setClearColor(0x000000, 0);
    r.shadowMap.enabled = false;
    r.setPixelRatio(getAdaptivePixelRatio(tier, isSoftwareGl, window.devicePixelRatio || 1));

    const canvas = r.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.dataset.testid = 'stakd-webgl-canvas';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) {
        onUnavailableRef.current?.();
      }
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 260);
    const camera = new THREE.PerspectiveCamera(32, initialWidth / initialHeight, 0.1, 40);

    // Zero-dependency procedural studio environment map for realistic satin Silver reflections
    const pmremGenerator = new THREE.PMREMGenerator(r);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Metallic studio lighting rig (Platinum key, Silver rim, Obsidian hemi ground, subtle Steel Blue fill)
    const hemiLight = new THREE.HemisphereLight(0xb8c2cc, 0x0b0d10, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xb8c2cc, 2.25);
    keyLight.position.set(5.2, 6.4, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8895a5, 1.35);
    rimLight.position.set(-5.0, 2.6, -4.4);
    scene.add(rimLight);

    const steelFill = new THREE.DirectionalLight(0x3d5a80, 0.55);
    steelFill.position.set(2.4, -2.5, 4.2);
    scene.add(steelFill);

    const maxAniso = r.capabilities.getMaxAnisotropy();
    const sculpture = buildStakdSculpture(maxAniso);
    scene.add(sculpture.root);

    const intensity = tier === 'high' ? 1 : 0.72;
    let curProgress = scrollProgressRef.current;
    let curPointerX = pointerRef.current.x;
    let curPointerY = pointerRef.current.y;
    let viewportZOffset = 0;
    let lastStage: ChoreographyStage = 0;
    let lastActiveLayer = -1;

    const applyPose = () => {
      const pose = computeSculpturePose(curProgress, curPointerX, curPointerY, intensity);
      sculpture.root.rotation.y = pose.groupRotY;
      sculpture.root.rotation.x = pose.groupRotX;
      sculpture.root.position.y = pose.groupY;

      for (let i = 0; i < 4; i++) {
        const lp = pose.layers[i];
        const layerObj = sculpture.layers[i];
        layerObj.position.set(lp.x, lp.y, lp.z);
        layerObj.rotation.set(lp.rotX, lp.rotY, 0);
      }

      camera.position.set(pose.camera.x, pose.camera.y, pose.camera.z + viewportZOffset);
      camera.lookAt(0, pose.camera.lookY, 0);

      if (pose.stage !== lastStage || pose.activeLayerIndex !== lastActiveLayer) {
        lastStage = pose.stage;
        lastActiveLayer = pose.activeLayerIndex;
        onPoseUpdateRef.current?.(pose.stage, pose.activeLayerIndex);
      }
    };

    const resize = () => {
      if (disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      viewportZOffset = w < 420 ? 1.1 : w < 620 ? 0.55 : 0;
      camera.updateProjectionMatrix();
      r.setPixelRatio(getAdaptivePixelRatio(tier, isSoftwareGl, window.devicePixelRatio || 1));
      r.setSize(w, h, false);
    };

    resize();
    applyPose();

    if (!isSoftwareGl) {
      r.compile(scene, camera);
    }

    const afterDraw = (cb: () => void) => {
      const gl = r.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 80);
          }
        };
        timeoutId = window.setTimeout(poll, 8);
      } else {
        timeoutId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (disposed || !isInViewport || !isTabVisible) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min(0.06, Math.max(0.008, (now - lastTimestamp) / 1000));
        lastTimestamp = now;

        const targetP = scrollProgressRef.current;
        const targetX = pointerRef.current.x;
        const targetY = pointerRef.current.y;

        if (isSoftwareGl) {
          curProgress = targetP;
          curPointerX = targetX;
          curPointerY = targetY;
        } else {
          curProgress = dampScalar(curProgress, targetP, 7.5, dt);
          curPointerX = dampScalar(curPointerX, targetX, 5.5, dt);
          curPointerY = dampScalar(curPointerY, targetY, 5.5, dt);
        }

        const stillMoving =
          !isSoftwareGl &&
          (Math.abs(targetP - curProgress) > 0.001 ||
            Math.abs(targetX - curPointerX) > 0.002 ||
            Math.abs(targetY - curPointerY) > 0.002);

        applyPose();
        r.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || stillMoving) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    wakeSignalRef.current = requestRender;

    r.render(scene, camera);
    onReadyRef.current?.();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      applyPose();
      requestRender();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible !== isInViewport) {
          isInViewport = nextVisible;
          if (isInViewport) {
            lastTimestamp = performance.now();
            requestRender();
          }
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible && isInViewport) {
        lastTimestamp = performance.now();
        requestRender();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      disposed = true;
      wakeSignalRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      sculpture.dispose();
      envTarget.dispose();
      r.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [tier, isSoftwareGl, scrollProgressRef, pointerRef, wakeSignalRef]);

  return <div ref={mountRef} className="h-full w-full" />;
}
