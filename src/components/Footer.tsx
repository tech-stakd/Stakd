import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND, SERVICES } from '../data/stakdContent';
import { PORTFOLIO_PROJECTS } from '../data/projects';

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#8895A5]/18 bg-[#0B0D10] py-16 text-[#B8C2CC]">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <a href="#home" aria-label="STAKD home" className="inline-flex items-center">
              <img
                src={BRAND.logoSrc}
                alt={BRAND.logoAlt}
                width={108}
                height={34}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#8895A5]">
              {BRAND.tagline}.
              <br />
              Independent digital studio crafting websites, mobile apps, web applications, and technical SEO.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#8895A5]">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[13.5px] text-[#B8C2CC]/85 transition-colors hover:text-[#3D5A80]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#8895A5]">
              Selected Work
            </p>
            <ul className="mt-4 space-y-2.5">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] text-[#B8C2CC]/85 transition-colors hover:text-[#3D5A80]"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#8895A5]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#8895A5]">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[13.5px] text-[#B8C2CC]/85 transition-colors hover:text-[#3D5A80]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13.5px] text-[#B8C2CC]/85 transition-colors hover:text-[#3D5A80]"
                >
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#8895A5]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#8895A5]/18 pt-7 text-[12.5px] text-[#8895A5] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>{BRAND.tagline}</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-[12.5px] font-medium text-[#B8C2CC] transition-colors hover:text-[#3D5A80] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
