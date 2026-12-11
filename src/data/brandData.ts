export interface CollectionItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  layout: 'hero-tall' | 'medium' | 'portrait' | 'wide-portrait';
}

export const BRAND_THEME = {
  // Deep warm antique gold sampled from the mala image for readable headings & wordmarks on white/ivory
  brandGold: '#A67C2E',
  brandGoldCssVar: 'var(--brand-gold)',
} as const;

export const BRAND_INFO = {
  name: 'NP JEWELS LIMBDIWALA',
  shortName: 'NP JEWELS',
  heritageName: 'LIMBDIWALA',
  tagline: 'Crafting Excellence. Continuing a Legacy.',
  taglineLines: ['Crafting Excellence.', 'Continuing a Legacy.'],
  description: '4th Generation Jewellery Manufacturer & Wholesaler',
  established: '1958',
  founder: 'Late Shree Nandlal Popatlal Patadia',
  heroEditorial:
    'Where generations of craftsmanship meet timeless design, every creation reflects a legacy of excellence.',
  aboutParagraphs: [
    'Since 1958, NP Jewels Limbdiwala has been carrying forward a legacy of jewellery craftsmanship, business expertise, and trusted relationships.',
    'Founded by the late Shree Nandlal Popatlal Patadia, our journey began with a vision to create quality jewellery and build lasting relationships within the jewellery industry.',
    'Today, as a 4th generation jewellery manufacturer and wholesaler, NP Jewels continues this legacy with a modern approach, specializing in the manufacturing and wholesale trade of CNC jewellery and vertical ornaments.',
  ],
  highlights: [
    { value: '1958', label: 'A Legacy Since 1958' },
    { value: '4th Generation', label: 'Family Heritage' },
    { value: 'Manufacturer & Wholesaler', label: 'Jewellery Expertise' },
  ],
  addressLines: [
    '214, Gold House,',
    'Boghani Street, Soni Bazaar,',
    'Rajkot – 360005,',
    'Gujarat, India.',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=214+Gold+House+Boghani+Street+Soni+Bazaar+Rajkot+360005+Gujarat+India',
  phoneDisplay: '9909264082',
  phoneHref: 'tel:9909264082',
  email: 'npjewels.1@gmail.com',
  emailHref: 'mailto:npjewels.1@gmail.com',
  instagramHandle: '@npjewels_',
  instagramUrl: 'https://www.instagram.com/npjewels_?stkn=ZmFvZndkdWFpdGRs',
  whatsappUrl: 'https://chat.whatsapp.com/Cxt5CJkTg0jKR9p5xxB6cU',
  copyright: '© 2026 NP Jewels Limbdiwala. All Rights Reserved.',
} as const;

export const BRAND_IMAGES = {
  // Official NP Jewels monogram crest (transparent PNG)
  logo: '/images/logo.png',
  // Transparent cutout of the 3-layer hero necklace (isolated from hero-source.jpg)
  heroMala: '/images/hero-mala-new.png',
} as const;

/**
 * Central jewellery collection catalogue (6 active pieces in /public/images/).
 * To add more items later: place files in /public/images/ and append entries here.
 */
export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: '01',
    label: 'Collection 01',
    src: '/images/collection-01.jpg',
    alt: 'NP Jewels Limbdiwala Collection 01 — Multi-strand vertical gold mala with fluted beads',
    layout: 'hero-tall',
  },
  {
    id: '02',
    label: 'Collection 02',
    src: '/images/collection-02.jpg',
    alt: 'NP Jewels Limbdiwala Collection 02 — Graded tri-tone textured gold bead mala',
    layout: 'medium',
  },
  {
    id: '03',
    label: 'Collection 03',
    src: '/images/collection-03.jpg',
    alt: 'NP Jewels Limbdiwala Collection 03 — Diamond-cut tri-tone CNC bead necklace',
    layout: 'medium',
  },
  {
    id: '04',
    label: 'Collection 04',
    src: '/images/collection-04.jpg',
    alt: 'NP Jewels Limbdiwala Collection 04 — Faceted CNC vertical gold bead mala',
    layout: 'portrait',
  },
  {
    id: '05',
    label: 'Collection 05',
    src: '/images/collection-05.jpg',
    alt: 'NP Jewels Limbdiwala Collection 05 — Five-layer vertical gold bead heritage mala',
    layout: 'portrait',
  },
  {
    id: '06',
    label: 'Collection 06',
    src: '/images/collection-06.jpg',
    alt: 'NP Jewels Limbdiwala Collection 06 — Five-layer gold bead mala with side motif detailing',
    layout: 'portrait',
  },
];
