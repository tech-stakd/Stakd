import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/stakdContent';
import {
  MobileAppMockup,
  SeoMockup,
  WebAppMockup,
  WebsiteMockup,
} from './serviceMockups/ServiceMockups';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

function renderServiceMockup(type: ServiceId) {
  switch (type) {
    case 'website':
      return <WebsiteMockup />;
    case 'mobile':
      return <MobileAppMockup />;
    case 'webapp':
      return <WebAppMockup />;
    case 'seo':
      return <SeoMockup />;
  }
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#8895A5]/18 bg-[#0B0D10] py-24 text-[#B8C2CC] sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#8895A5]/20 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[660px]">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8895A5]">
              Capabilities
            </p>
            <h2
              className="font-display mt-3 text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[#B8C2CC]"
              style={{ textWrap: 'balance' }}
            >
              Engineering every digital layer
            </h2>
          </div>
          <p className="max-w-[40ch] text-[15px] leading-[1.65] text-[#8895A5]">
            Focused studio disciplines executed under one architectural standard for clarity, speed, and longevity.
          </p>
        </div>

        <div className="divide-y divide-[#8895A5]/16">
          {SERVICES.map((service, idx) => {
            const visualFirst = idx % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid grid-cols-1 items-center gap-12 py-16 last:pb-2 lg:grid-cols-12 lg:gap-16 lg:py-24"
              >
                <div
                  className={`lg:col-span-5 ${visualFirst ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <span
                    aria-hidden="true"
                    className="tabular-nums font-display block text-[clamp(2.75rem,4.8vw,4.25rem)] leading-none font-light tracking-[-0.04em] text-[#8895A5]/60"
                  >
                    {service.index}
                  </span>

                  <h3 className="font-display mt-4 text-[clamp(1.65rem,2.6vw,2.2rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#B8C2CC]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] font-medium text-[#B8C2CC]/85">
                    {service.summary}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.7] text-[#8895A5]">
                    {service.description}
                  </p>

                  <ul className="mt-7 space-y-2.5 border-t border-[#8895A5]/18 pt-6">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 text-[13.5px] leading-[1.5] text-[#B8C2CC]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-[1px] w-3.5 shrink-0 bg-[#3D5A80]"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-[2px] border border-[#8895A5]/32 bg-[#1C222B]/45 px-5 py-2.5 text-[13px] font-medium tracking-[0.015em] text-[#B8C2CC] transition-colors duration-150 hover:border-[#3D5A80] hover:bg-[#3D5A80] hover:text-[#B8C2CC] cursor-pointer"
                    >
                      <span>{service.inquiryLabel}</span>
                      <ArrowRight className="h-4 w-4 text-[#8895A5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#B8C2CC]" />
                    </button>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  {renderServiceMockup(service.mockupType)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
