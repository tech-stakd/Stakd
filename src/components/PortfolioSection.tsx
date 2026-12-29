import React, { useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';

function ProjectPlate({ project }: { project: PortfolioProject }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col border-t border-[#8895A5]/28 pt-6 pb-4">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] w-full overflow-hidden border border-[#8895A5]/26 bg-[#303740] transition-colors duration-200 group-hover:border-[#3D5A80]"
        aria-label={`View ${project.title} website in a new tab`}
      >
        {!imgFailed ? (
          <img
            src={project.previewImage}
            alt={project.imageAlt}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#303740] p-6 text-center">
            <Globe className="h-6 w-6 text-[#8895A5]" aria-hidden="true" />
            <div>
              <p className="font-display text-[17px] font-semibold text-[#B8C2CC]">{project.title}</p>
              <p className="mt-1 text-[12px] text-[#8895A5]">{project.category}</p>
            </div>
          </div>
        )}
      </a>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div className="flex min-w-0 items-baseline gap-4">
          <span className="tabular-nums font-display text-[13px] font-semibold tracking-[0.06em] text-[#8895A5]">
            {project.index}
          </span>
          <div className="min-w-0">
            <h3 className="font-display truncate text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-[#B8C2CC]">
              {project.title}
            </h3>
            <p className="mt-1 text-[13.5px] text-[#8895A5]">
              {project.category}
            </p>
          </div>
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border-b border-[#3D5A80] pb-0.5 text-[13px] font-medium text-[#B8C2CC] transition-colors duration-150 hover:border-[#B8C2CC] whitespace-nowrap"
        >
          <span>View Website</span>
          <ArrowUpRight className="h-4 w-4 text-[#8895A5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8C2CC]" />
        </a>
      </div>
    </article>
  );
}

export function PortfolioSection() {
  return (
    <section
      id="work"
      className="border-y border-[#8895A5]/18 bg-[#1C222B] py-24 text-[#B8C2CC] sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8895A5]">
              Portfolio
            </p>
            <h2
              className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[#B8C2CC]"
              style={{ textWrap: 'balance' }}
            >
              Selected Work
            </h2>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.65] text-[#8895A5] sm:text-[17px]">
              Six live digital experiences designed and engineered by STAKD across hospitality, dining, and modern specialty retail.
            </p>
          </div>
          <p className="tabular-nums text-[12.5px] font-medium tracking-[0.06em] uppercase text-[#8895A5] shrink-0">
            01 — 06 / Live Sites
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-x-14 lg:gap-y-16">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectPlate key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
