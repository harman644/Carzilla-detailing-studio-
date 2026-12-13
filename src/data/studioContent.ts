import type { GalleryItem, InstagramPost, StudioSettings } from '../types/studio';

export const STUDIO_CONTACT = {
  businessName: 'Carzilla Detailing Studio',
  address: 'Rampur Road, Lakkar Mandi, SBS Nagar, Doraha, Punjab, India.',
  shortLocation: 'Doraha, Punjab, India.',
  phoneDisplay: '81462 94965',
  phoneHref: 'tel:+918146294965',
  whatsappNumber: '918146294965',
  instagramHandle: '@carzilla_doraha',
  instagramUrl: 'https://www.instagram.com/carzilla_doraha/',
};

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Carzilla+Detailing+Studio+Rampur+Road+Lakkar+Mandi+SBS+Nagar+Doraha+Punjab+India',
  latitude: 30.7932,
  longitude: 76.0028,
  logoUrl: '',
};

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_luxury_sports_car_1797184288561.jpg',
  about: '/src/assets/images/about_detailing_studio_1797184289197.jpg',
  ceramic: '/src/assets/images/service_ceramic_beading_1797184288058.jpg',
  ppf: '/src/assets/images/service_ppf_installation_1797184289404.jpg',
  carWash: '/src/assets/images/service_car_wash_foam_1797184291917.jpg',
};

export const BRAND_VALUES = [
  {
    number: '01',
    title: 'PRECISION',
    subtitle: 'Every detail matters.',
    detail:
      'Dedicated multi-stage inspection lighting and measured surface care ensure every panel, seam, and emblem receives deliberate attention.',
  },
  {
    number: '02',
    title: 'PASSION',
    subtitle: 'Driven by automotive excellence.',
    detail:
      'Every vehicle enters our studio bay as a craft project—treated with patience, discipline, and genuine respect for automotive design.',
  },
  {
    number: '03',
    title: 'PERFECTION',
    subtitle: 'Quality in every finish.',
    detail:
      'From crisp foam wash prep to deep ceramic gloss and transparent PPF alignment, we refine every finish before final handover.',
  },
] as const;

export interface ServiceDefinition {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  bookingService:
    | 'Car Wash'
    | 'Complete Car Detailing'
    | 'Ceramic Coating'
    | 'PPF';
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  ctaLabel: string;
  isFlagship?: boolean;
}

export const STUDIO_SERVICES: ServiceDefinition[] = [
  {
    number: '01',
    id: 'car-wash',
    title: 'PREMIUM CAR WASH',
    subtitle: 'Refined Maintenance & Foam Care',
    bookingService: 'Car Wash',
    description:
      'A disciplined multi-step studio wash crafted to lift road film safely while preserving delicate clearcoat clarity and trim finishes.',
    image: STUDIO_IMAGES.carWash,
    imageAlt: 'Luxury black performance SUV covered in dense detailing snow foam inside the Carzilla wash bay',
    highlights: [
      'Professional Car Wash',
      'Exterior Wash',
      'Foam Wash',
      'Complete Car Cleaning',
    ],
    ctaLabel: 'BOOK PREMIUM WASH',
  },
  {
    number: '02',
    id: 'car-detailing',
    title: 'CAR DETAILING',
    subtitle: 'Comprehensive Cabin & Exterior Restoration',
    bookingService: 'Complete Car Detailing',
    description:
      'Deep interior rejuvenation and thorough exterior decontamination designed to restore showroom freshness across leather, trim, alloys, and engine bays.',
    image: STUDIO_IMAGES.about,
    imageAlt: 'Master automotive detailer refining gloss black bodywork under studio inspection lighting',
    highlights: [
      'Interior Detailing',
      'Exterior Detailing',
      'Deep Cleaning',
      'Dashboard Cleaning',
      'Seat Cleaning',
      'Carpet Cleaning',
      'Engine Detailing',
      'Alloy Detailing',
    ],
    ctaLabel: 'SCHEDULE DETAILING',
  },
  {
    number: '03',
    id: 'ceramic-coating',
    title: 'CERAMIC COATING',
    subtitle: 'Flagship Gloss & Hydrophobic Shield',
    bookingService: 'Ceramic Coating',
    description:
      'Enhance your vehicle’s gloss and enjoy advanced surface protection with professional ceramic coating solutions.',
    image: STUDIO_IMAGES.ceramic,
    imageAlt: 'Jet-black sports coupe hood showing crisp spherical water beading on ceramic-coated paint',
    highlights: [
      'Surface Preparation',
      'Paint Enhancement',
      'Ceramic Coating Application',
      'Hydrophobic Surface Protection',
    ],
    ctaLabel: 'EXPLORE CERAMIC COATING',
    isFlagship: true,
  },
  {
    number: '04',
    id: 'ppf',
    title: 'PAINT PROTECTION FILM — PPF',
    subtitle: 'Flagship Optical Clearcoat Armor',
    bookingService: 'PPF',
    description:
      'Preserve your vehicle’s original beauty with premium paint protection film designed to help protect against everyday road wear.',
    image: STUDIO_IMAGES.ppf,
    imageAlt: 'Close-up of crystal-clear transparent Paint Protection Film being installed on a gloss black front fender',
    highlights: [
      'Paint Protection Film',
      'Transparent PPF',
      'Professional Film Installation',
      'Exterior Paint Protection',
    ],
    ctaLabel: 'DISCOVER PPF',
    isFlagship: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Professional Attention to Detail',
    description:
      'Every curve, badge, trim edge, and cabin surface is inspected under dedicated studio lighting.',
    icon: 'eye',
  },
  {
    title: 'Quality-Focused Work',
    description:
      'Measured preparation stages and methodical application rather than rushed volume washing.',
    icon: 'award',
  },
  {
    title: 'Complete Car Care',
    description:
      'Seamless care spanning studio foam washing, deep cabin detailing, engine bays, and exterior protection.',
    icon: 'layers',
  },
  {
    title: 'Premium Detailing Services',
    description:
      'Curated workflows tailored to daily-driven luxury sedans, SUVs, and enthusiast performance cars.',
    icon: 'sparkles',
  },
  {
    title: 'Customer Satisfaction Focus',
    description:
      'Clear communication, transparent walkthroughs, and studio guidance tailored to your vehicle.',
    icon: 'heart',
  },
  {
    title: 'Advanced Paint Care Solutions',
    description:
      'Dedicated Ceramic Coating and transparent PPF installations engineered to preserve gloss and finish.',
    icon: 'shield',
  },
] as const;

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'studio-showcase-ceramic',
    title: 'Hydrophobic Gloss Finish',
    category: 'Ceramic Coating',
    imageUrl: STUDIO_IMAGES.ceramic,
    vehicle: 'Studio Ceramic Showcase',
    caption: 'Surface preparation, paint enhancement, and hydrophobic ceramic protection under studio light.',
    sortOrder: 1,
    isDefault: true,
  },
  {
    id: 'studio-showcase-ppf',
    title: 'Precision Transparent PPF',
    category: 'PPF Installation',
    imageUrl: STUDIO_IMAGES.ppf,
    vehicle: 'Studio PPF Showcase',
    caption: 'Custom-aligned transparent Paint Protection Film laid smoothly across sculpted front contours.',
    sortOrder: 2,
    isDefault: true,
  },
  {
    id: 'studio-showcase-correction',
    title: 'Multi-Stage Paint Refinement',
    category: 'Paint Correction',
    imageUrl: STUDIO_IMAGES.about,
    vehicle: 'Studio Polishing Showcase',
    caption: 'Controlled machine polishing and clarity inspection inside our dark studio bay.',
    sortOrder: 3,
    isDefault: true,
  },
  {
    id: 'studio-showcase-wash',
    title: 'Velvet Snow Foam Bath',
    category: 'Car Wash',
    imageUrl: STUDIO_IMAGES.carWash,
    vehicle: 'Studio Wash Bay Showcase',
    caption: 'Thick snow foam pre-wash designed to lift road grime safely without harsh contact.',
    sortOrder: 4,
    isDefault: true,
  },
  {
    id: 'studio-showcase-exterior',
    title: 'Obsidian Mirror Reflection',
    category: 'Exterior Detailing',
    imageUrl: STUDIO_IMAGES.hero,
    vehicle: 'Studio Exterior Showcase',
    caption: 'Deep liquid-glass finish achieved through meticulous exterior decontamination and polishing.',
    sortOrder: 5,
    isDefault: true,
  },
  {
    id: 'studio-showcase-polishing',
    title: 'Final Gloss Inspection',
    category: 'Polishing',
    imageUrl: STUDIO_IMAGES.about,
    vehicle: 'Studio Inspection Showcase',
    caption: 'Targeted optical polishing for crisp depth and uniform light reflection across dark clearcoats.',
    sortOrder: 6,
    isDefault: true,
  },
];

export const DEFAULT_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-default-1',
    caption: 'Mirror-black ceramic gloss with crisp water beading inside the Doraha studio bay.',
    imageUrl: STUDIO_IMAGES.ceramic,
    postUrl: 'https://www.instagram.com/carzilla_doraha/',
    serviceTag: 'Ceramic Coating',
    sortOrder: 1,
    isDefault: true,
  },
  {
    id: 'ig-default-2',
    caption: 'Transparent PPF installation—preserving original factory finish edge to edge.',
    imageUrl: STUDIO_IMAGES.ppf,
    postUrl: 'https://www.instagram.com/carzilla_doraha/',
    serviceTag: 'PPF Installation',
    sortOrder: 2,
    isDefault: true,
  },
  {
    id: 'ig-default-3',
    caption: 'Snow foam wash ritual before precision exterior detailing at @carzilla_doraha.',
    imageUrl: STUDIO_IMAGES.carWash,
    postUrl: 'https://www.instagram.com/carzilla_doraha/',
    serviceTag: 'Foam Wash',
    sortOrder: 3,
    isDefault: true,
  },
  {
    id: 'ig-default-4',
    caption: 'Beyond shine. Every reflection inspected under overhead studio lighting.',
    imageUrl: STUDIO_IMAGES.hero,
    postUrl: 'https://www.instagram.com/carzilla_doraha/',
    serviceTag: 'Full Detailing',
    sortOrder: 4,
    isDefault: true,
  },
];
