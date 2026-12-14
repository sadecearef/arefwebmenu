export type CategoryId =
  | 'barber'
  | 'sushi'
  | 'restaurant'
  | 'fitness'
  | 'internet-club';

export interface ProjectSite {
  id: string;
  title: string;
  domain: string;
  url: string;
  edition: string;
  description: string;
  highlights: string[];
}

export interface CategoryItem {
  id: CategoryId;
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  tagline: string;
  cropRect?: {
    sx: number;
    sy: number;
    sw: number;
    sh: number;
  };
  projects: ProjectSite[];
}

export const MOCKUP_ASSET_URL =
  '/assets/aistudio/file_0000000004dc8210a43accac7aff97ef_69ce08dd.png';

export const HERO_BG_URL =
  '/assets/aistudio/file_0000000094088210a69e97d4c97891f5_fcb42ca9.png';

export const CONTACT_WHATSAPP = {
  display: '077 187 2827',
  url: 'https://wa.me/994771872827',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'barber',
    title: 'Barber',
    subtitleLine1: 'Premium Barber',
    subtitleLine2: 'Website Designs',
    tagline:
      'Bespoke digital menus, appointment showcases, and dark-luxury grooming experiences.',
    cropRect: {
      sx: 350,
      sy: 1008,
      sw: 380,
      sh: 154,
    },
    projects: [
      {
        id: 'barber-1',
        title: 'Barber Web Menu — Edition 01',
        domain: 'barberwebmenu.vercel.app',
        url: 'https://barberwebmenu.vercel.app',
        edition: '01',
        description:
          'Refined barbershop digital menu featuring signature grooming services, transparent pricing, and effortless client booking.',
        highlights: ['Interactive Service Menu', 'Mobile-First Speed', 'Direct Booking Flow'],
      },
      {
        id: 'barber-2',
        title: 'Barber Web Menu — Edition 02',
        domain: 'barberwebmenu2.vercel.app',
        url: 'https://barberwebmenu2.vercel.app',
        edition: '02',
        description:
          'Bold dark-luxury barbershop experience crafted with elevated typography, curated treatment tiers, and instant appointment access.',
        highlights: ['Dark Editorial Aesthetic', 'Curated Service Tiers', 'Responsive Layout'],
      },
    ],
  },
  {
    id: 'sushi',
    title: 'Sushi',
    subtitleLine1: 'Modern Sushi',
    subtitleLine2: 'Restaurant Sites',
    tagline:
      'Minimalist Japanese dining menus with atmospheric dish presentation and seamless ordering.',
    cropRect: {
      sx: 370,
      sy: 1202,
      sw: 360,
      sh: 154,
    },
    projects: [
      {
        id: 'sushi-1',
        title: 'Rock & Roll Sushi — Edition 01',
        domain: 'rockrollsushi-az.surge.sh',
        url: 'https://rockrollsushi-az.surge.sh',
        edition: '01',
        description:
          'Modern sushi digital menu featuring curated signature rolls, combo sets, and fast mobile browsing.',
        highlights: ['Interactive Roll Menu', 'Mobile-First Speed', 'Quick Order Flow'],
      },
      {
        id: 'sushi-2',
        title: 'Japonika Sushi — Edition 02',
        domain: 'japonikasushi-az.vercel.app',
        url: 'https://japonikasushi-az.vercel.app',
        edition: '02',
        description:
          'Refined Japanese sushi restaurant showcase crafted with editorial dish presentation, transparent pricing, and responsive navigation.',
        highlights: ['Japanese Aesthetic', 'Curated Menu Sets', 'Responsive Layout'],
      },
    ],
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    subtitleLine1: 'Elegant Restaurant',
    subtitleLine2: 'Websites',
    tagline:
      'Fine-dining digital flagships designed to elevate table reservations and tasting menus.',
    cropRect: {
      sx: 375,
      sy: 1394,
      sw: 355,
      sh: 154,
    },
    projects: [
      {
        id: 'restaurant-1',
        title: 'Restaurant Web Menu — Edition 01',
        domain: 'restaurantwebmenu.vercel.app',
        url: 'https://restaurantwebmenu.vercel.app',
        edition: '01',
        description:
          'Refined restaurant digital menu featuring curated dining courses, clear pricing, and seamless table reservation flow.',
        highlights: ['Interactive Menu', 'Mobile-First Speed', 'Elegant Showcase'],
      },
    ],
  },
  {
    id: 'fitness',
    title: 'Fitness',
    subtitleLine1: 'Powerful Gym',
    subtitleLine2: 'Website Designs',
    tagline:
      'High-impact athletic club platforms built around membership conversion and class schedules.',
    cropRect: {
      sx: 370,
      sy: 1586,
      sw: 360,
      sh: 154,
    },
    projects: [],
  },
  {
    id: 'internet-club',
    title: 'Internet Club',
    subtitleLine1: 'Modern Gaming &',
    subtitleLine2: 'Internet Club Sites',
    tagline: 'This section is currently empty.',
    projects: [],
  },
];
