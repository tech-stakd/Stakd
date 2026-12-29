import React from 'react';

interface HeroFallbackSculptureProps {
  progress?: number;
  className?: string;
}

const LAYER_CONFIG = [
  { index: '04', title: 'Search Visibility', subtitle: 'Technical SEO', offsetX: -14 },
  { index: '03', title: 'Web Applications', subtitle: 'Dashboards & Platforms', offsetX: -5 },
  { index: '02', title: 'Mobile Architecture', subtitle: 'iOS & Android', offsetX: 5 },
  { index: '01', title: 'Website Systems', subtitle: 'Fast & Responsive', offsetX: 14 },
] as const;

export function HeroFallbackSculpture({
  progress = 0.2,
  className = '',
}: HeroFallbackSculptureProps) {
  const spread = 0.88 + Math.min(1, Math.max(0, progress)) * 0.24;

  return (
    <div
      className={`stakd-perspective relative flex h-full w-full items-center justify-center select-none ${className}`}
      data-testid="hero-static-sculpture"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute bottom-10 h-16 w-[68%] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(11,13,16,0.92) 0%, rgba(11,13,16,0) 72%)',
        }}
      />

      <div
        className="relative h-[260px] w-[280px] sm:h-[310px] sm:w-[370px] lg:h-[350px] lg:w-[430px]"
        style={{ transform: 'rotateX(50deg) rotateZ(-28deg)', transformStyle: 'preserve-3d' }}
      >
        {LAYER_CONFIG.map((layer, idx) => {
          const translateZ = (idx - 1.5) * 40 * spread;
          return (
            <div
              key={layer.index}
              className="stakd-layer-plate absolute inset-x-0 top-1/2 -mt-[110px] h-[220px] rounded-[6px] border border-[#8895A5]/28 bg-gradient-to-br from-[#303740] to-[#1C222B] p-5 shadow-[0_24px_48px_rgba(11,13,16,0.7)]"
              style={{
                transform: `translate3d(${layer.offsetX}px, 0, ${translateZ}px)`,
                zIndex: idx + 1,
              }}
            >
              {/* Satin Metallic Silver / Steel Blue top rim hairline */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
                  idx === 3 ? 'bg-[#3D5A80]' : 'bg-[#8895A5]/45'
                }`}
              />

              <div className="flex items-center justify-between border-b border-[#8895A5]/20 pb-3">
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.06em] text-[#B8C2CC]">
                  <span className="tabular-nums text-[#8895A5]">{layer.index}</span>
                  <span>{layer.title}</span>
                </div>
                <span className={`h-[3px] w-6 ${idx === 3 ? 'bg-[#3D5A80]' : 'bg-[#8895A5]/35'}`} />
              </div>

              {idx === 3 ? (
                <div className="mt-4 grid grid-cols-12 gap-3">
                  <div className="col-span-7 space-y-2.5">
                    <div className="h-3 w-4/5 bg-[#B8C2CC]/88" />
                    <div className="h-1.5 w-full bg-[#8895A5]/35" />
                    <div className="h-1.5 w-3/4 bg-[#8895A5]/24" />
                    <div className="pt-2">
                      <div className="h-5 w-20 bg-[#3D5A80]" />
                    </div>
                  </div>
                  <div className="col-span-5 border border-[#8895A5]/22 bg-[#1C222B]/75" />
                  <div className="col-span-12 mt-1 grid grid-cols-3 gap-2">
                    <div className="h-9 border border-[#8895A5]/18 bg-[#0B0D10]/65" />
                    <div className="h-9 border border-[#8895A5]/18 bg-[#0B0D10]/65" />
                    <div className="h-9 border border-[#8895A5]/18 bg-[#0B0D10]/65" />
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-col gap-3">
                  <div className="h-2 w-2/3 bg-[#8895A5]/35" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-14 border border-[#8895A5]/18 bg-[#0B0D10]/55" />
                    <div className="h-14 border border-[#8895A5]/18 bg-[#0B0D10]/55" />
                    <div className="h-14 border border-[#8895A5]/18 bg-[#0B0D10]/55" />
                  </div>
                  <p className="text-[11px] text-[#8895A5]">{layer.subtitle}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
