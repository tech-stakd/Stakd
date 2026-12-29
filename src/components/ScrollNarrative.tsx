import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { getClientVisualTier, type VisualTier } from '../lib/deviceTier';
import { clamp01, computeSculpturePose, type ChoreographyStage } from '../lib/scrollChoreography';
import { HeroFallbackSculpture } from './HeroFallbackSculpture';

const StakdCanvas = lazy(() => import('./StakdCanvas'));

interface ScrollNarrativeProps {
  onStartProject: () => void;
}

const STAGE_LABELS: Record<ChoreographyStage, string> = {
  0: 'Architectural Stack',
  1: 'Controlled Depth',
  2: 'Interface Layers',
  3: 'Unified System',
};

const DISCIPLINE_NAMES = [
  '01 — Website Development',
  '02 — Mobile Applications',
  '03 — Web Applications',
  '04 — SEO & Search Visibility',
] as const;

export function ScrollNarrative({ onStartProject }: ScrollNarrativeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const wakeSignalRef = useRef<(() => void) | null>(null);
  const fallbackWrapRef = useRef<HTMLDivElement | null>(null);
  const stageTextRef = useRef<HTMLSpanElement | null>(null);
  const disciplineTextRef = useRef<HTMLSpanElement | null>(null);

  const [tierState, setTierState] = useState<{ tier: VisualTier; isSoftwareGl: boolean }>({
    tier: 'static',
    isSoftwareGl: false,
  });
  const [canvasReady, setCanvasReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const idleTimer = window.setTimeout(() => {
      setTierState(getClientVisualTier());
    }, 60);
    return () => window.clearTimeout(idleTimer);
  }, []);

  // Update stage/discipline readout via DOM refs directly — zero React rerenders on scroll
  const applyHudReadout = (stage: ChoreographyStage, activeLayerIndex: number) => {
    if (stageTextRef.current) {
      stageTextRef.current.textContent = STAGE_LABELS[stage];
    }
    if (disciplineTextRef.current) {
      disciplineTextRef.current.textContent =
        DISCIPLINE_NAMES[activeLayerIndex] ?? DISCIPLINE_NAMES[0];
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let rafQueued = false;

    const updateScroll = () => {
      rafQueued = false;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(rect.height * 0.85, 1);
      const progress = clamp01(-rect.top / travel);
      scrollProgressRef.current = progress;

      const pose = computeSculpturePose(progress, pointerRef.current.x, pointerRef.current.y, 1);
      applyHudReadout(pose.stage, pose.activeLayerIndex);

      if (!reducedMotion && fallbackWrapRef.current && tierState.tier === 'static') {
        const shiftY = Math.round(progress * 14);
        fallbackWrapRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
      }

      wakeSignalRef.current?.();
    };

    const onScroll = () => {
      if (!rafQueued) {
        rafQueued = true;
        requestAnimationFrame(updateScroll);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || tierState.tier !== 'high' || tierState.isSoftwareGl) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      wakeSignalRef.current?.();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      section.removeEventListener('pointermove', onPointerMove);
    };
  }, [tierState]);

  const show3D = tierState.tier !== 'static' && !webglFailed;

  return (
    <section
      id="home"
      ref={sectionRef}
      data-visual-tier={webglFailed ? 'static' : tierState.tier}
      className="relative flex min-h-[min(100svh,880px)] items-center overflow-x-clip bg-[#0B0D10] pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural grid lines strictly in low-opacity Metallic Silver */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(136,149,165,0.06) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-7 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left editorial typography — immediately visible before WebGL loads */}
        <div className="lg:col-span-6 lg:pr-10">
          <p className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8895A5]">
            Independent Digital Studio
          </p>

          <h1
            className="font-display mt-3.5 text-[clamp(2.6rem,5.6vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-[#B8C2CC] sm:mt-5"
            style={{ textWrap: 'balance' }}
          >
            We Build,
            <br />
            You Grow.
          </h1>

          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.64] text-[#8895A5] sm:mt-7 sm:text-[17px] sm:leading-[1.68]">
            STAKD designs and develops websites, mobile apps, web applications, and SEO strategies for ambitious businesses.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-10 sm:gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-6 py-3 text-[13.5px] font-semibold tracking-[0.01em] text-[#B8C2CC] transition-colors duration-200 hover:border-[#8895A5]/60 hover:bg-[#303740] sm:min-h-[50px] sm:px-7 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-[#8895A5]/35 bg-[#1C222B]/40 px-6 py-3 text-[13.5px] font-medium tracking-[0.01em] text-[#B8C2CC] transition-colors duration-200 hover:border-[#3D5A80] hover:bg-[#1C222B] sm:min-h-[50px] sm:px-7 whitespace-nowrap shrink-0"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4 text-[#8895A5]" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-[#8895A5]/22 pt-5 text-[12.5px] text-[#8895A5] sm:mt-12 sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:pt-6 sm:text-[13px]">
            <span>Websites</span>
            <span aria-hidden="true" className="hidden text-[#8895A5]/40 sm:inline">
              ·
            </span>
            <span>Mobile Apps</span>
            <span aria-hidden="true" className="hidden text-[#8895A5]/40 sm:inline">
              ·
            </span>
            <span>Web Applications</span>
            <span aria-hidden="true" className="hidden text-[#8895A5]/40 sm:inline">
              ·
            </span>
            <span>SEO</span>
          </div>
        </div>

        {/* Right visual stage: integrated architectural monolith */}
        <div className="relative h-[250px] w-full sm:h-[420px] lg:col-span-6 lg:h-[560px]">
          <div
            ref={fallbackWrapRef}
            className={`absolute inset-0 transition-opacity duration-500 ${
              show3D && canvasReady ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <HeroFallbackSculpture progress={0.18} />
          </div>

          {show3D && (
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                canvasReady ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <Suspense fallback={null}>
                <StakdCanvas
                  tier={tierState.tier as Exclude<VisualTier, 'static'>}
                  isSoftwareGl={tierState.isSoftwareGl}
                  scrollProgressRef={scrollProgressRef}
                  pointerRef={pointerRef}
                  wakeSignalRef={wakeSignalRef}
                  onPoseUpdate={applyHudReadout}
                  onReady={() => setCanvasReady(true)}
                  onUnavailable={() => setWebglFailed(true)}
                />
              </Suspense>
            </div>
          )}

          {/* Discreet scroll-synchronized caption — flat Titanium hairline, no backdrop blur over WebGL */}
          <div className="pointer-events-none absolute right-0 bottom-0 hidden items-center gap-3 border-t border-[#8895A5]/22 pt-2.5 text-[11.5px] tracking-[0.03em] text-[#8895A5] sm:flex">
            <span ref={stageTextRef} className="text-[#B8C2CC]">
              Architectural Stack
            </span>
            <span aria-hidden="true" className="text-[#3D5A80]">
              /
            </span>
            <span ref={disciplineTextRef} className="tabular-nums">
              01 — Website Development
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
