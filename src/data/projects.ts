export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  url: string;
  previewImage: string;
  imageAlt: string;
}

/**
 * Centralized portfolio manifest.
 * To swap a preview image, replace the WebP file under /public/assets/portfolio/
 * or update `previewImage` below. All six live links are managed in this single file.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aire-tribeca',
    index: '01',
    title: 'Aire Tribeca',
    category: 'Hospitality & Interactive Web',
    url: 'https://aire-tribeca.vercel.app/',
    previewImage: '/assets/portfolio/aire-tribeca.webp',
    imageAlt: 'Desktop preview of the Aire Tribeca thermal baths website',
  },
  {
    id: 'bluestone-lane-tribeca-cafe',
    index: '02',
    title: 'Bluestone Lane Tribeca Café',
    category: 'Food & Beverage Web Experience',
    url: 'https://bluestone-lane-tribeca-cafe.vercel.app/',
    previewImage: '/assets/portfolio/bluestone-lane.webp',
    imageAlt: 'Desktop preview of the Bluestone Lane Tribeca Café website',
  },
  {
    id: 'crown-shy',
    index: '03',
    title: 'Crown Shy',
    category: 'Fine Dining & Reservations Web',
    url: 'https://crown-shy.vercel.app/',
    previewImage: '/assets/portfolio/crown-shy.webp',
    imageAlt: 'Desktop preview of the Crown Shy restaurant website',
  },
  {
    id: 'the-daily-pour',
    index: '04',
    title: 'The Daily Pour',
    category: 'Specialty Café & Digital Menu',
    url: 'https://the-daily-pour-eight.vercel.app/menu',
    previewImage: '/assets/portfolio/the-daily-pour.webp',
    imageAlt: 'Desktop preview of The Daily Pour specialty café web experience',
  },
  {
    id: 'alder-ember-coffee-house',
    index: '05',
    title: 'Alder & Ember Coffee House',
    category: 'Roastery & Online Ordering Web',
    url: 'https://alder-ember-coffee-house-pdbb.vercel.app/',
    previewImage: '/assets/portfolio/alder-ember.webp',
    imageAlt: 'Desktop preview of the Alder & Ember Coffee House website',
  },
  {
    id: 'la-cabra',
    index: '06',
    title: 'La Cabra',
    category: 'Editorial Café & Bakery Web',
    url: 'https://la-cabra-alpha.vercel.app/',
    previewImage: '/assets/portfolio/la-cabra.webp',
    imageAlt: 'Desktop preview of the La Cabra East Village website',
  },
];
