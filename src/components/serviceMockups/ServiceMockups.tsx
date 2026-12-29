import React from 'react';
import { BarChart3, Globe, Home, Layers, Search, Smartphone, TrendingUp, Users } from 'lucide-react';

export function WebsiteMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-[640px] overflow-hidden rounded-[2px] border border-[#8895A5]/25 bg-[#1C222B]"
      aria-label="Illustrative website interface mockup inside a minimal browser frame"
    >
      {/* Architectural browser hairline bar */}
      <div className="flex h-9 items-center justify-between gap-4 border-b border-[#8895A5]/20 bg-[#303740]/80 px-4">
        <div className="flex items-center gap-2 text-[11px] text-[#B8C2CC]/85">
          <Globe className="h-3 w-3 shrink-0 text-[#8895A5]" aria-hidden="true" />
          <span className="truncate tracking-[0.01em]">northline-studio.example</span>
        </div>
        <span className="text-[10px] tracking-[0.08em] uppercase text-[#8895A5] whitespace-nowrap">
          Illustrative
        </span>
      </div>

      {/* Rendered editorial website layout */}
      <div className="bg-[#0B0D10] p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-[#8895A5]/18 pb-4">
          <span className="font-display text-[13px] font-semibold tracking-[-0.01em] text-[#B8C2CC]">
            Northline
          </span>
          <div className="flex items-center gap-4 text-[11px] text-[#8895A5]">
            <span className="hidden sm:inline">Work</span>
            <span className="hidden sm:inline">Practice</span>
            <span>Contact</span>
            <span className="rounded-[2px] bg-[#3D5A80] px-2.5 py-1 text-[10.5px] font-semibold text-[#B8C2CC]">
              Inquire
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-12 items-start gap-5">
          <div className="col-span-7 space-y-3">
            <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#8895A5]">
              Digital Architecture
            </p>
            <p className="font-display text-[19px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#B8C2CC] sm:text-[22px]">
              Clear interfaces for growing teams.
            </p>
            <p className="text-[11px] leading-[1.55] text-[#8895A5]">
              Responsive platforms engineered for fast load speed and crisp typographic order.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <span className="inline-block rounded-[2px] bg-[#3D5A80] px-3 py-1.5 text-[10px] font-semibold text-[#B8C2CC]">
                Start Project
              </span>
              <span className="inline-block rounded-[2px] border border-[#8895A5]/32 px-3 py-1.5 text-[10px] text-[#B8C2CC]">
                View Index
              </span>
            </div>
          </div>

          <div className="col-span-5 space-y-2.5 border border-[#8895A5]/20 bg-[#1C222B] p-3.5">
            <div className="flex items-center justify-between text-[10px] text-[#8895A5]">
              <span>Grid System</span>
              <span className="tabular-nums text-[#B8C2CC]">12 col</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-10 bg-[#303740]" />
              <div className="h-10 bg-[#3D5A80]/60" />
              <div className="h-10 bg-[#303740]" />
            </div>
            <div className="h-12 border border-[#8895A5]/18 bg-[#0B0D10]/70" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#8895A5]/18 pt-4">
          {[
            ['Responsive', 'Desktop & Mobile'],
            ['Accessible', 'Semantic HTML'],
            ['Performant', 'Lean Assets'],
          ].map(([title, sub]) => (
            <div key={title}>
              <p className="text-[11px] font-semibold text-[#B8C2CC]">{title}</p>
              <p className="mt-0.5 text-[10px] text-[#8895A5]">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MobileAppMockup() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-3"
      aria-label="Illustrative mobile app interface mockup inside a minimal metallic device frame"
    >
      {/* Secondary ghost screen for layered depth */}
      <div
        aria-hidden="true"
        className="hidden h-[364px] w-[198px] -translate-x-10 translate-y-4 rounded-[26px] border border-[#8895A5]/18 bg-[#1C222B]/55 p-4 sm:block"
      >
        <div className="mx-auto mb-5 h-1 w-14 bg-[#8895A5]/30" />
        <div className="space-y-3">
          <div className="h-24 border border-[#8895A5]/15 bg-[#0B0D10]/55" />
          <div className="h-2.5 w-2/3 bg-[#303740]" />
          <div className="h-2.5 w-1/2 bg-[#303740]/80" />
          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="h-16 border border-[#8895A5]/14 bg-[#0B0D10]/45" />
            <div className="h-16 border border-[#8895A5]/14 bg-[#0B0D10]/45" />
          </div>
        </div>
      </div>

      {/* Primary graphite device frame */}
      <div className="relative z-10 w-[268px] rounded-[30px] border border-[#8895A5]/30 bg-[#303740] p-2.5 sm:-ml-16">
        <div className="overflow-hidden rounded-[22px] border border-[#8895A5]/18 bg-[#0B0D10]">
          <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-medium text-[#8895A5]">
            <span className="tabular-nums text-[#B8C2CC]">9:41</span>
            <div className="h-3.5 w-14 rounded-full bg-[#1C222B]" aria-hidden="true" />
            <span className="text-[9px] tracking-[0.04em]">5G</span>
          </div>

          <div className="px-4 pt-3 pb-3">
            <p className="text-[9.5px] tracking-[0.08em] uppercase text-[#8895A5]">
              Illustrative App UI
            </p>
            <p className="font-display mt-1 text-[17px] font-semibold tracking-[-0.015em] text-[#B8C2CC]">
              Today&apos;s Schedule
            </p>
          </div>

          <div className="mx-4 border border-[#8895A5]/22 bg-[#1C222B] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-medium text-[#8895A5]">Active Session</span>
              <span className="tabular-nums text-[10px] text-[#B8C2CC]">10:30 AM</span>
            </div>
            <p className="mt-1.5 text-[13px] font-semibold text-[#B8C2CC]">Design Review</p>
            <div className="mt-3 h-[3px] w-full bg-[#0B0D10]">
              <div className="h-full w-2/3 bg-[#3D5A80]" />
            </div>
          </div>

          <div className="mt-3 space-y-2 px-4 pb-4">
            {[
              ['Order Pickup', 'Ready in 15 min'],
              ['Saved Locations', '3 items'],
              ['Preferences', 'Notifications'],
            ].map(([label, meta]) => (
              <div
                key={label}
                className="flex items-center justify-between border border-[#8895A5]/15 bg-[#1C222B]/55 px-3 py-2.5"
              >
                <span className="text-[11px] font-medium text-[#B8C2CC]">{label}</span>
                <span className="text-[10px] text-[#8895A5]">{meta}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 border-t border-[#8895A5]/18 bg-[#1C222B]/70 py-2.5 text-center">
            <div className="flex flex-col items-center gap-0.5 text-[#B8C2CC]">
              <Home className="h-3.5 w-3.5 text-[#3D5A80]" aria-hidden="true" />
              <span className="text-[9px]">Home</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#8895A5]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[9px]">Orders</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#8895A5]">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[9px]">Account</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebAppMockup() {
  const rows = [
    { name: 'Client Onboarding Flow', owner: 'Operations', status: 'In Review', value: 'Phase 2' },
    { name: 'Inventory Sync Module', owner: 'Commerce', status: 'Active', value: 'v2.1' },
    { name: 'Quarterly Export View', owner: 'Reporting', status: 'Planned', value: 'Draft' },
  ];

  return (
    <div
      className="relative mx-auto w-full max-w-[640px] overflow-hidden rounded-[2px] border border-[#8895A5]/25 bg-[#0B0D10]"
      aria-label="Illustrative web application dashboard mockup"
    >
      <div className="grid min-h-[328px] grid-cols-12">
        <aside className="col-span-3 hidden flex-col justify-between border-r border-[#8895A5]/18 bg-[#1C222B] p-4 sm:flex">
          <div>
            <p className="font-display text-[12px] font-semibold tracking-tight text-[#B8C2CC]">
              Workspace
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.06em] uppercase text-[#8895A5]">
              Illustrative
            </p>
            <div className="mt-5 space-y-1 text-[11px]">
              {[
                { label: 'Overview', icon: BarChart3, active: true },
                { label: 'Projects', icon: Layers, active: false },
                { label: 'Directory', icon: Users, active: false },
                { label: 'Insights', icon: TrendingUp, active: false },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-[2px] px-2.5 py-2 ${
                      item.active
                        ? 'bg-[#3D5A80] font-medium text-[#B8C2CC]'
                        : 'text-[#8895A5]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-[10px] text-[#8895A5]">Sample view</p>
        </aside>

        <div className="col-span-12 p-4 sm:col-span-9 sm:p-5">
          <div className="flex items-center justify-between border-b border-[#8895A5]/18 pb-3">
            <div>
              <p className="font-display text-[14px] font-semibold text-[#B8C2CC]">
                Operations Overview
              </p>
              <p className="text-[10.5px] text-[#8895A5]">Illustrative interface layout</p>
            </div>
            <div className="border border-[#8895A5]/25 bg-[#1C222B] px-2.5 py-1 text-[10px] tracking-[0.04em] text-[#B8C2CC]">
              30 Days
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              ['Open Views', '14'],
              ['Workflows', '06'],
              ['Teams', '03'],
            ].map(([label, num]) => (
              <div
                key={label}
                className="border border-[#8895A5]/18 bg-[#1C222B] p-2.5"
              >
                <p className="text-[10px] text-[#8895A5]">{label}</p>
                <p className="tabular-nums mt-1 font-display text-[18px] font-semibold text-[#B8C2CC]">
                  {num}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 border border-[#8895A5]/18 bg-[#1C222B]/70 p-3">
            <div className="mb-2 flex items-center justify-between text-[10px] text-[#8895A5]">
              <span>Weekly activity (sample)</span>
              <span className="tabular-nums text-[#B8C2CC]">Mon – Sun</span>
            </div>
            <svg viewBox="0 0 360 80" className="h-[72px] w-full" aria-hidden="true">
              <line x1="0" y1="20" x2="360" y2="20" stroke="#8895A5" strokeOpacity="0.18" />
              <line x1="0" y1="45" x2="360" y2="45" stroke="#8895A5" strokeOpacity="0.18" />
              <line x1="0" y1="70" x2="360" y2="70" stroke="#8895A5" strokeOpacity="0.18" />
              <path
                d="M0 64 C40 60, 72 48, 110 50 C150 52, 185 28, 232 32 C275 36, 315 16, 360 12 L360 80 L0 80 Z"
                fill="#3D5A80"
                fillOpacity="0.22"
              />
              <path
                d="M0 64 C40 60, 72 48, 110 50 C150 52, 185 28, 232 32 C275 36, 315 16, 360 12"
                fill="none"
                stroke="#3D5A80"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="360" cy="12" r="3" fill="#B8C2CC" />
            </svg>
          </div>

          <div className="mt-4 overflow-hidden border border-[#8895A5]/18">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#303740] text-[#B8C2CC]">
                <tr>
                  <th className="px-3 py-2 font-medium">Module</th>
                  <th className="hidden px-3 py-2 font-medium sm:table-cell">Area</th>
                  <th className="px-3 py-2 font-medium">State</th>
                  <th className="px-3 py-2 text-right font-medium">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8895A5]/16 bg-[#1C222B]/45 text-[#8895A5]">
                {rows.map((row) => (
                  <tr key={row.name}>
                    <td className="px-3 py-2 font-medium text-[#B8C2CC]">{row.name}</td>
                    <td className="hidden px-3 py-2 sm:table-cell">{row.owner}</td>
                    <td className="px-3 py-2">{row.status}</td>
                    <td className="tabular-nums px-3 py-2 text-right text-[#B8C2CC]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SeoMockup() {
  const checklist = [
    { label: 'Semantic heading structure', state: 'Verified' },
    { label: 'Mobile viewport & tap targets', state: 'Verified' },
    { label: 'Structured metadata & sitemap', state: 'Verified' },
  ];

  const bars = [26, 36, 46, 56, 70, 86];

  return (
    <div
      className="relative mx-auto w-full max-w-[640px] space-y-4 rounded-[2px] border border-[#8895A5]/25 bg-[#0B0D10] p-5 sm:p-6"
      aria-label="Illustrative search result preview and SEO checklist"
    >
      <div className="flex items-center gap-2.5 border border-[#8895A5]/22 bg-[#1C222B] px-3.5 py-2.5 text-[12px] text-[#B8C2CC]">
        <Search className="h-3.5 w-3.5 text-[#8895A5] shrink-0" aria-hidden="true" />
        <span className="truncate">custom website and web app studio</span>
        <span className="ml-auto text-[10px] tracking-[0.08em] uppercase text-[#8895A5] whitespace-nowrap">
          Illustrative
        </span>
      </div>

      <div className="border border-[#8895A5]/20 bg-[#1C222B]/80 p-4">
        <div className="flex items-center gap-2 text-[11px] text-[#8895A5]">
          <span className="h-1.5 w-1.5 bg-[#3D5A80]" aria-hidden="true" />
          <span className="truncate">example-business.com &rsaquo; services</span>
        </div>
        <p className="font-display mt-2 text-[15.5px] font-semibold text-[#B8C2CC]">
          STAKD — High-Performance Websites, Apps &amp; Technical SEO
        </p>
        <p className="mt-1.5 text-[12px] leading-[1.55] text-[#8895A5]">
          Clean architecture, structured metadata, responsive layouts, and technical search foundations built for long-term organic discoverability.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="border border-[#8895A5]/18 bg-[#1C222B]/55 p-4 sm:col-span-6">
          <div className="flex items-center justify-between text-[10.5px] text-[#8895A5]">
            <span>Crawl &amp; index trend</span>
            <span className="tracking-[0.06em] uppercase">Sample</span>
          </div>
          <div className="mt-4 flex h-[78px] items-end gap-2">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className={`flex-1 ${
                  idx === bars.length - 1 ? 'bg-[#3D5A80]' : 'bg-[#303740]'
                }`}
                style={{ height: `${height}%` }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between border border-[#8895A5]/18 bg-[#1C222B]/55 p-4 sm:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.02em] text-[#B8C2CC]">
            Technical SEO Checklist
          </p>
          <ul className="mt-3 space-y-2.5">
            {checklist.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-2 text-[11px] text-[#8895A5]"
              >
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 text-[10px] font-medium text-[#B8C2CC]">{item.state}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
