// In-memory apparels catalogue — stand-in for a backend-driven product
// list so the /apparels/shop ("New In") page can render a real
// browse-and-filter experience before the API lands.

export type ApparelCategory =
  | 'Kurta'
  | 'Lehenga'
  | 'Anarkali'
  | 'Churidar'
  | 'Sharara';

export type ApparelOccasion = 'everyday' | 'festive' | 'bridal';

export type Apparel = {
  id: string;
  href: string;
  name: string;
  category: ApparelCategory;
  occasion: ApparelOccasion;
  image: string;
  price: number;          // in rupees
  mrp: number;            // in rupees — struck-through price
  rating: number;         // out of 5
  reviews: number;
  stock: number;
  flags: Array<'new' | 'bestseller' | 'sale'>;
  addedOn: string;        // ISO date — drives default "newest first" sort
};

export const APPAREL_CATEGORIES: ApparelCategory[] = [
  'Kurta',
  'Lehenga',
  'Anarkali',
  'Churidar',
  'Sharara',
];

export const APPAREL_OCCASIONS: { key: ApparelOccasion; label: string }[] = [
  { key: 'everyday', label: 'Everyday' },
  { key: 'festive', label: 'Festive' },
  { key: 'bridal', label: 'Bridal' },
];

// All known photos per category — drives the PDP gallery thumb rail so
// the user can see every piece of each folder, not just the handful we
// assigned as product mains. Order matters: first image in the list
// becomes the "lead" when a product doesn't override its own image.
export const CATEGORY_IMAGE_POOL: Record<ApparelCategory, string[]> = {
  Kurta: [
    '/Apparels/Kurta/Kurta2.png',
    '/Apparels/Kurta/Kurta3.png',
    '/Apparels/Kurta/Kurta4.png',
    '/Apparels/Kurta/Kurta5.png',
    '/Apparels/Kurta/Kurta6.png',
    '/Apparels/Kurta/Kurta7.png',
  ],
  Lehenga: [
    '/Apparels/Lehengas/Lehenga1.png',
    '/Apparels/Lehengas/Lehenga2.png',
    '/Apparels/Lehengas/Lehenga3.png',
    '/Apparels/Lehengas/Lehenga4.png',
    '/Apparels/Lehengas/l1.png',
    '/Apparels/Lehengas/l2.png',
    '/Apparels/Lehengas/l4.png',
    '/Apparels/Lehengas/l5.png',
    '/Apparels/Lehengas/l6.png',
  ],
  Anarkali: [
    '/Apparels/Salwar/Salwar1.png',
    '/Apparels/Salwar/Salwar2.png',
    '/Apparels/Salwar/Salwar3.png',
    '/Apparels/Salwar/salwar4.png',
  ],
  Churidar: [
    '/Apparels/Salwar/Salwar7.png',
    '/Apparels/Salwar/salwar6.png',
    '/Apparels/Salwar/salwar8.png',
  ],
  Sharara: [
    '/Apparels/Salwar/salwar5.png',
  ],
};

export const APPAREL_PRICE_BUCKETS: {
  id: string;
  label: string;
  min: number;
  max: number;
}[] = [
  { id: 'under-3k', label: 'Under ₹3,000', min: 0, max: 3000 },
  { id: '3-8k', label: '₹3,000 – ₹8,000', min: 3000, max: 8000 },
  { id: '8-20k', label: '₹8,000 – ₹20,000', min: 8000, max: 20000 },
  { id: '20-40k', label: '₹20,000 – ₹40,000', min: 20000, max: 40000 },
  { id: 'above-40k', label: 'Above ₹40,000', min: 40000, max: 0 },
];

export const APPARELS: Apparel[] = [
  {
    id: 'ap-rani-silk-kurta',
    href: '/apparels/kurtas',
    name: 'Rani Pink Silk Kurta',
    category: 'Kurta',
    occasion: 'festive',
    image: '/Apparels/Kurta/Kurta2.png',
    price: 6900,
    mrp: 8500,
    rating: 4.9,
    reviews: 142,
    stock: 2,
    flags: ['new', 'bestseller'],
    addedOn: '2026-12-18',
  },
  {
    id: 'ap-emerald-zari-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Emerald Zari Anarkali',
    category: 'Anarkali',
    occasion: 'festive',
    image: '/Apparels/Salwar/Salwar1.png',
    price: 11400,
    mrp: 13900,
    rating: 4.8,
    reviews: 89,
    stock: 1,
    flags: ['new'],
    addedOn: '2026-12-20',
  },
  {
    id: 'ap-coral-chikankari-lehenga',
    href: '/apparels/lehengas',
    name: 'Coral Chikankari Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/Lehenga1.png',
    price: 38600,
    mrp: 44500,
    rating: 5.0,
    reviews: 34,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-21',
  },
  {
    id: 'ap-mustard-gota-churidar',
    href: '/apparels/salwar-suits',
    name: 'Mustard Gota Churidar',
    category: 'Churidar',
    occasion: 'festive',
    image: '/Apparels/Salwar/salwar6.png',
    price: 7800,
    mrp: 9100,
    rating: 4.6,
    reviews: 73,
    stock: 4,
    flags: ['new'],
    addedOn: '2026-12-15',
  },
  {
    id: 'ap-indigo-block-sharara',
    href: '/apparels/salwar-suits',
    name: 'Indigo Block-Print Sharara',
    category: 'Sharara',
    occasion: 'festive',
    image: '/Apparels/Salwar/Salwar2.png',
    price: 9250,
    mrp: 10800,
    rating: 4.7,
    reviews: 31,
    stock: 2,
    flags: ['new'],
    addedOn: '2026-12-22',
  },
  {
    id: 'ap-ivory-chanderi-kurta',
    href: '/apparels/kurtas',
    name: 'Ivory Chanderi Kurta Set',
    category: 'Kurta',
    occasion: 'festive',
    image: '/Apparels/Kurta/Kurta3.png',
    price: 5400,
    mrp: 6500,
    rating: 4.7,
    reviews: 121,
    stock: 6,
    flags: ['new', 'bestseller'],
    addedOn: '2026-12-10',
  },
  {
    id: 'ap-raktarani-bridal-lehenga',
    href: '/apparels/lehengas',
    name: 'Raktarani Bridal Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/Lehenga2.png',
    price: 54000,
    mrp: 62000,
    rating: 5.0,
    reviews: 28,
    stock: 2,
    flags: ['new', 'bestseller'],
    addedOn: '2026-12-08',
  },
  {
    id: 'ap-mayura-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Mayura Anarkali Suit',
    category: 'Anarkali',
    occasion: 'festive',
    image: '/Apparels/Salwar/Salwar2.png',
    price: 12400,
    mrp: 14900,
    rating: 4.8,
    reviews: 65,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-19',
  },
  {
    id: 'ap-jade-silk-kurta',
    href: '/apparels/kurtas',
    name: 'Jade Silk Kurta',
    category: 'Kurta',
    occasion: 'everyday',
    image: '/Apparels/Kurta/Kurta4.png',
    price: 4900,
    mrp: 5800,
    rating: 4.7,
    reviews: 121,
    stock: 8,
    flags: ['new'],
    addedOn: '2026-12-17',
  },
  {
    id: 'ap-chandrika-churidar',
    href: '/apparels/salwar-suits',
    name: 'Chandrika Churidar Set',
    category: 'Churidar',
    occasion: 'festive',
    image: '/Apparels/Salwar/Salwar7.png',
    price: 7200,
    mrp: 8500,
    rating: 4.6,
    reviews: 73,
    stock: 5,
    flags: ['new'],
    addedOn: '2026-12-16',
  },
  {
    id: 'ap-kanchi-zari-kurta',
    href: '/apparels/kurtas',
    name: 'Kanchi Zari Kurta',
    category: 'Kurta',
    occasion: 'festive',
    image: '/Apparels/Kurta/Kurta5.png',
    price: 5890,
    mrp: 6900,
    rating: 4.7,
    reviews: 50,
    stock: 7,
    flags: ['new'],
    addedOn: '2026-12-14',
  },
  {
    id: 'ap-maroon-zardozi-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Maroon Zardozi Anarkali',
    category: 'Anarkali',
    occasion: 'bridal',
    image: '/Apparels/Salwar/Salwar3.png',
    price: 9450,
    mrp: 11200,
    rating: 4.8,
    reviews: 42,
    stock: 4,
    flags: ['new'],
    addedOn: '2026-12-13',
  },
  {
    id: 'ap-samantha-border-lehenga',
    href: '/apparels/lehengas',
    name: 'Samantha Border Bridal Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/Lehenga3.png',
    price: 48600,
    mrp: 56000,
    rating: 4.9,
    reviews: 28,
    stock: 2,
    flags: ['new'],
    addedOn: '2026-12-12',
  },
  {
    id: 'ap-jade-mirror-churidar',
    href: '/apparels/salwar-suits',
    name: 'Jade Mirror-Work Churidar',
    category: 'Churidar',
    occasion: 'festive',
    image: '/Apparels/Salwar/salwar8.png',
    price: 7250,
    mrp: 8900,
    rating: 4.6,
    reviews: 36,
    stock: 5,
    flags: ['new'],
    addedOn: '2026-12-11',
  },
  {
    id: 'ap-ivory-chanderi-sharara',
    href: '/apparels/salwar-suits',
    name: 'Ivory Chanderi Sharara Set',
    category: 'Sharara',
    occasion: 'festive',
    image: '/Apparels/Salwar/salwar5.png',
    price: 11980,
    mrp: 13500,
    rating: 4.7,
    reviews: 31,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-09',
  },
  {
    id: 'ap-pastel-mul-kurta',
    href: '/apparels/kurtas',
    name: 'Pastel Mul Kurta Set',
    category: 'Kurta',
    occasion: 'everyday',
    image: '/Apparels/Kurta/Kurta6.png',
    price: 4290,
    mrp: 5100,
    rating: 4.5,
    reviews: 58,
    stock: 9,
    flags: ['new'],
    addedOn: '2026-12-07',
  },
  {
    id: 'ap-emerald-silk-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Emerald Silk Anarkali',
    category: 'Anarkali',
    occasion: 'festive',
    image: '/Apparels/Salwar/salwar4.png',
    price: 13750,
    mrp: 15900,
    rating: 4.8,
    reviews: 24,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-06',
  },
  {
    id: 'ap-rani-festive-lehenga',
    href: '/apparels/lehengas',
    name: 'Rani Pink Festive Lehenga',
    category: 'Lehenga',
    occasion: 'festive',
    image: '/Apparels/Lehengas/Lehenga4.png',
    price: 32400,
    mrp: 38500,
    rating: 4.7,
    reviews: 19,
    stock: 2,
    flags: ['new'],
    addedOn: '2026-12-05',
  },
  {
    id: 'ap-sage-cotton-kurta',
    href: '/apparels/kurtas',
    name: 'Sage Cotton Kurta Set',
    category: 'Kurta',
    occasion: 'everyday',
    image: '/Apparels/Kurta/Kurta7.png',
    price: 2890,
    mrp: 3500,
    rating: 4.6,
    reviews: 94,
    stock: 11,
    flags: ['new'],
    addedOn: '2026-12-04',
  },
  {
    id: 'ap-crimson-silk-sharara',
    href: '/apparels/salwar-suits',
    name: 'Crimson Silk Sharara',
    category: 'Sharara',
    occasion: 'bridal',
    image: '/Apparels/Salwar/salwar6.png',
    price: 18900,
    mrp: 21500,
    rating: 4.9,
    reviews: 22,
    stock: 2,
    flags: ['new'],
    addedOn: '2026-12-03',
  },
  {
    id: 'ap-wine-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Wine Velvet Anarkali',
    category: 'Anarkali',
    occasion: 'bridal',
    image: '/Apparels/Salwar/Salwar3.png',
    price: 16500,
    mrp: 19800,
    rating: 4.8,
    reviews: 17,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-02',
  },
  {
    id: 'ap-peach-chanderi-churidar',
    href: '/apparels/salwar-suits',
    name: 'Peach Chanderi Churidar',
    category: 'Churidar',
    occasion: 'everyday',
    image: '/Apparels/Salwar/Salwar1.png',
    price: 5400,
    mrp: 6500,
    rating: 4.5,
    reviews: 41,
    stock: 7,
    flags: ['new'],
    addedOn: '2026-12-01',
  },
  {
    id: 'ap-magenta-lehenga',
    href: '/apparels/lehengas',
    name: 'Magenta Resham Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/l1.png',
    price: 42800,
    mrp: 49500,
    rating: 4.9,
    reviews: 13,
    stock: 1,
    flags: ['new'],
    addedOn: '2026-11-30',
  },
  {
    id: 'ap-butter-yellow-kurta',
    href: '/apparels/kurtas',
    name: 'Butter Yellow Mul Kurta',
    category: 'Kurta',
    occasion: 'everyday',
    image: '/Apparels/Kurta/Kurta2.png',
    price: 3290,
    mrp: 3900,
    rating: 4.6,
    reviews: 67,
    stock: 10,
    flags: ['new'],
    addedOn: '2026-11-28',
  },
  {
    id: 'ap-peacock-zari-lehenga',
    href: '/apparels/lehengas',
    name: 'Peacock Zari Lehenga',
    category: 'Lehenga',
    occasion: 'festive',
    image: '/Apparels/Lehengas/l2.png',
    price: 36800,
    mrp: 42500,
    rating: 4.8,
    reviews: 21,
    stock: 3,
    flags: ['new'],
    addedOn: '2026-12-23',
  },
  {
    id: 'ap-mehendi-green-silk-lehenga',
    href: '/apparels/lehengas',
    name: 'Mehendi Green Silk Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/l4.png',
    price: 46200,
    mrp: 53000,
    rating: 4.9,
    reviews: 17,
    stock: 2,
    flags: ['new', 'bestseller'],
    addedOn: '2026-12-02',
  },
  {
    id: 'ap-blush-chikankari-lehenga',
    href: '/apparels/lehengas',
    name: 'Blush Pink Chikankari Lehenga',
    category: 'Lehenga',
    occasion: 'festive',
    image: '/Apparels/Lehengas/l5.png',
    price: 29400,
    mrp: 34200,
    rating: 4.7,
    reviews: 24,
    stock: 4,
    flags: ['new'],
    addedOn: '2026-11-29',
  },
  {
    id: 'ap-ivory-pearl-lehenga',
    href: '/apparels/lehengas',
    name: 'Ivory Pearl-Work Lehenga',
    category: 'Lehenga',
    occasion: 'bridal',
    image: '/Apparels/Lehengas/l6.png',
    price: 58400,
    mrp: 66000,
    rating: 5.0,
    reviews: 11,
    stock: 1,
    flags: ['new'],
    addedOn: '2026-11-26',
  },
];

export function formatApparelPrice(n: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(n)}`;
}

export function apparelDiscount(a: Apparel): number {
  if (!a.mrp || a.mrp <= a.price) return 0;
  return Math.round(((a.mrp - a.price) / a.mrp) * 100);
}

// IDs for apparels always use this prefix — lets the shop store / cart
// drawer route product lookups to the apparels catalog instead of the
// sarees catalog without a separate catalog registry.
export function isApparelId(id: string): boolean {
  return id.startsWith('ap-');
}

// Adapter: maps an Apparel to the Saree shape used by the cart drawer,
// bag panel, and checkout. Keeps those UIs unchanged while letting
// apparels flow through. The `kind` field under `details` is a small
// sentinel for link-building (cart/bag need to send users to the
// /apparels/shop detail page, not /shop).
import type { Saree } from './sarees';

export function apparelToSaree(a: Apparel): Saree {
  return {
    id: a.id,
    name: a.name,
    weave: a.category as Saree['weave'],
    region: 'Thridha Varnam Apparels',
    tier: a.occasion === 'bridal' ? 'bridal' : a.occasion === 'festive' ? 'festive' : 'everyday',
    price: a.price,
    mrp: a.mrp,
    badges: [],
    story: '',
    image: a.image,
    palette: [],
    details: {
      length: '',
      blouse: '',
      zari: '',
    },
    occasion: a.occasion,
    flags: a.flags,
    stock: a.stock,
  };
}

export function getApparelAsSaree(id: string): Saree | undefined {
  const match = APPARELS.find((a) => a.id === id);
  return match ? apparelToSaree(match) : undefined;
}
