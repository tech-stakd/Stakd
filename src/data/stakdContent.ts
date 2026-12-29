export const BRAND = {
  name: 'STAKD',
  tagline: 'We Build, You Grow',
  email: 'techstakd@gmail.com',
  instagramUrl: 'https://www.instagram.com/tech_stakd?dmpr=cWNndXFteWx1Z3lp',
  instagramHandle: '@tech_stakd',
  logoSrc: '/assets/brand/stakd-logo.webp',
  logoAlt: 'STAKD official logo',
  kMarkSrc: '/assets/brand/stakd-k-mark.webp',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Selected Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export type ServiceId = 'website' | 'mobile' | 'webapp' | 'seo';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  summary: string;
  description: string;
  capabilities: string[];
  inquiryLabel: string;
  mockupType: ServiceId;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website',
    index: '01',
    title: 'Website Development',
    summary: 'Custom, responsive websites designed for speed, usability and business growth.',
    description:
      'Editorial brand sites, service platforms, and hospitality experiences engineered for rapid load times, clear hierarchy, and dependable performance across desktop and mobile.',
    capabilities: [
      'Bespoke responsive architecture and design systems',
      'Core Web Vitals and lean asset delivery',
      'Semantic markup and accessibility standards',
      'Clear navigation and direct inquiry flows',
    ],
    inquiryLabel: 'Inquire on Website Development',
    mockupType: 'website',
  },
  {
    id: 'mobile',
    index: '02',
    title: 'Mobile Application Development',
    summary: 'Intuitive mobile experiences designed for iOS and Android.',
    description:
      'Clean, touch-friendly mobile applications shaped around real user tasks, smooth screen transitions, and dependable state handling on everyday devices.',
    capabilities: [
      'Cross-platform iOS and Android interface systems',
      'Thumb-friendly navigation and focused screen flows',
      'API integration, authentication, and state sync',
      'Release preparation and ongoing refinement',
    ],
    inquiryLabel: 'Inquire on Mobile Applications',
    mockupType: 'mobile',
  },
  {
    id: 'webapp',
    index: '03',
    title: 'Web Application Development',
    summary: 'Custom dashboards, platforms and business applications.',
    description:
      'Purpose-built internal tools, client portals, and multi-view web software designed to turn complex operations into calm, dependable workflows.',
    capabilities: [
      'Structured dashboards, tables, and reporting views',
      'Role-aware workflows and maintainable data models',
      'Modern React, TypeScript, and Node.js architecture',
      'Reusable component libraries built for longevity',
    ],
    inquiryLabel: 'Inquire on Web Applications',
    mockupType: 'webapp',
  },
  {
    id: 'seo',
    index: '04',
    title: 'SEO & Search Engine Optimization',
    summary: 'Technical SEO, on-page optimization and organic search visibility strategies.',
    description:
      'Foundational search engineering built directly into your site architecture so crawlers index cleanly, pages load promptly, and high-intent audiences discover your brand.',
    capabilities: [
      'Technical audits, crawlability, and sitemap hygiene',
      'On-page metadata, headings, and structured data',
      'Performance, mobile usability, and layout stability',
      'Search-intent structure and content hierarchy',
    ],
    inquiryLabel: 'Inquire on SEO',
    mockupType: 'seo',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We clarify business objectives, audience needs, technical constraints, and search opportunities before drafting a single layout.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We establish visual direction, typography, structure, and interactive systems so every screen reads with calm authority.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We engineer clean, responsive, fast-loading code across web, mobile, and server layers with disciplined verification.',
  },
  {
    number: '04',
    title: 'Grow',
    description:
      'We launch with technical SEO foundations, performance verification, and structured handoff ready for long-term iteration.',
  },
];

export const BUDGET_OPTIONS = [
  'Under $1000',
  '$1000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
  'Not sure yet',
] as const;

export const ABOUT_CONTENT = {
  headline: 'Built for ambition. Designed for growth.',
  paragraphs: [
    'STAKD brings design direction, frontend engineering, application development, and technical SEO together under one disciplined studio practice. Instead of passing disconnected mockups to slow templates, we craft cohesive digital systems built for clarity and longevity.',
    'From flagship brand websites to mobile applications, custom business platforms, and organic search foundations, every layer is engineered to feel deliberate on desktop and fast on ordinary mobile hardware.',
  ],
  pillars: [
    {
      title: 'Editorial precision',
      detail: 'Typography, spacing, and hierarchy structured around real user decisions.',
    },
    {
      title: 'Speed as a standard',
      detail: 'Optimized assets, demand-based motion, and lean code across every viewport.',
    },
    {
      title: 'Search-ready structure',
      detail: 'Semantic HTML, clean metadata, and technical clarity built in from the start.',
    },
  ],
} as const;
