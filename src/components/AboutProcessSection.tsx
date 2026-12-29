import React from 'react';
import { ABOUT_CONTENT, PROCESS_STEPS } from '../data/stakdContent';

export function AboutProcessSection() {
  return (
    <div className="bg-[#1C222B] text-[#B8C2CC]">
      {/* About Section */}
      <section
        id="about"
        className="border-b border-[#8895A5]/18 py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8895A5]">
              About STAKD
            </p>
            <h2
              className="font-display mt-3 text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#B8C2CC]"
              style={{ textWrap: 'balance' }}
            >
              {ABOUT_CONTENT.headline}
            </h2>
            <div className="mt-7 h-[2px] w-14 bg-[#3D5A80]" aria-hidden="true" />
          </div>

          <div className="space-y-6 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-[62ch] text-[16px] leading-[1.72] text-[#8895A5] sm:text-[17.5px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#8895A5]/22 pt-9 sm:grid-cols-3">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#B8C2CC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#8895A5]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        className="border-b border-[#8895A5]/18 py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[620px]">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8895A5]">
                Process
              </p>
              <h2
                className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#B8C2CC]"
                style={{ textWrap: 'balance' }}
              >
                Four stages from brief to launch
              </h2>
            </div>
            <p className="max-w-[38ch] text-[14.5px] leading-[1.6] text-[#8895A5]">
              A direct, structured sequence designed to keep scope sharp and execution predictable.
            </p>
          </div>

          <div className="relative mt-14 lg:mt-16">
            {/* Desktop connecting hairline */}
            <div
              aria-hidden="true"
              className="hidden h-[1px] w-full bg-[#8895A5]/45 lg:block"
            />
            {/* Mobile vertical connecting hairline */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[5px] w-[1px] bg-[#8895A5]/45 lg:hidden"
            />

            <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-10">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="relative pl-8 lg:pt-8 lg:pl-0"
                >
                  {/* Node marker sitting cleanly on the connecting hairline */}
                  <span
                    aria-hidden="true"
                    className="absolute top-[7px] left-0 h-[11px] w-[11px] border border-[#3D5A80] bg-[#1C222B] lg:-top-[6px]"
                  />

                  <div className="flex items-baseline gap-2.5">
                    <span className="tabular-nums font-display text-[13px] font-semibold tracking-[0.08em] text-[#8895A5]">
                      {step.number}
                    </span>
                    <span aria-hidden="true" className="text-[#3D5A80]">
                      —
                    </span>
                    <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#B8C2CC]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 max-w-[34ch] text-[14.5px] leading-[1.68] text-[#8895A5]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
