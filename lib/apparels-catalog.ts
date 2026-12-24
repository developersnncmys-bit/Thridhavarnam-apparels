// Shared apparels catalog — stand-in product data until the apparels
// backend lands. The IDs here are the same ones wired into
// WishlistButton on each home-page section, so the wishlist view can
// resolve `apparel-*` ids back to full product details.

export type ApparelProduct = {
  id: string;
  href: string;
  name: string;
  category: string;
  image: string;
  price: string;
  mrp?: string;
  discount?: number;
};

type BestsellerCard = ApparelProduct & {
  mrp: string;
  discount: number;
  rating: number;
  reviews: number;
  badge?: string;
};

export const APPAREL_BESTSELLERS: BestsellerCard[] = [
  {
    id: 'apparel-ivory-chanderi-kurta',
    href: '/apparels/kurtas',
    name: 'Ivory Chanderi Kurta Set',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta3.png',
    price: '₹6,900',
    mrp: '₹8,500',
    discount: 19,
    rating: 4.9,
    reviews: 142,
    badge: 'Bestseller',
  },
  {
    id: 'apparel-raktarani-bridal-lehenga',
    href: '/apparels/lehengas',
    name: 'Raktarani Bridal Lehenga',
    category: 'Lehenga',
    image: '/Apparels/Lehengas/Lehenga2.png',
    price: '₹54,000',
    mrp: '₹62,000',
    discount: 13,
    rating: 5.0,
    reviews: 34,
    badge: 'Bestseller',
  },
  {
    id: 'apparel-mayura-anarkali-suit',
    href: '/apparels/salwar-suits',
    name: 'Mayura Anarkali Suit',
    category: 'Anarkali',
    image: '/Apparels/Salwar/Salwar2.png',
    price: '₹12,400',
    mrp: '₹14,900',
    discount: 17,
    rating: 4.8,
    reviews: 89,
    badge: 'Bestseller',
  },
  {
    id: 'apparel-jade-silk-kurta',
    href: '/apparels/kurtas',
    name: 'Jade Silk Kurta',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta4.png',
    price: '₹4,900',
    mrp: '₹5,800',
    discount: 15,
    rating: 4.7,
    reviews: 121,
    badge: 'New',
  },
  {
    id: 'apparel-chandrika-churidar-set',
    href: '/apparels/salwar-suits',
    name: 'Chandrika Churidar Set',
    category: 'Churidar',
    image: '/Apparels/Salwar/Salwar7.png',
    price: '₹7,200',
    mrp: '₹8,500',
    discount: 15,
    rating: 4.6,
    reviews: 73,
  },
];

type NewArrivalCard = ApparelProduct & {
  mrp: string;
  discount: number;
  rating: number;
  reviews: number;
};

export const APPAREL_NEW_ARRIVALS: NewArrivalCard[] = [
  {
    id: 'apparel-new-kanchi-kurta',
    href: '/apparels/kurtas',
    name: 'Kanchi Zari Kurta',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta5.png',
    price: '₹5,890',
    mrp: '₹6,900',
    discount: 15,
    rating: 4.7,
    reviews: 50,
  },
  {
    id: 'apparel-new-maroon-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Maroon Zardozi Anarkali',
    category: 'Anarkali',
    image: '/Apparels/Salwar/Salwar3.png',
    price: '₹9,450',
    mrp: '₹11,200',
    discount: 15,
    rating: 4.8,
    reviews: 42,
  },
  {
    id: 'apparel-new-bridal-lehenga-2',
    href: '/apparels/lehengas',
    name: 'Samantha Border Bridal Lehenga',
    category: 'Lehenga',
    image: '/Apparels/Lehengas/Lehenga3.png',
    price: '₹48,600',
    mrp: '₹56,000',
    discount: 13,
    rating: 4.9,
    reviews: 28,
  },
  {
    id: 'apparel-new-jade-churidar',
    href: '/apparels/salwar-suits',
    name: 'Jade Mirror-Work Churidar',
    category: 'Churidar',
    image: '/Apparels/Salwar/salwar8.png',
    price: '₹7,250',
    mrp: '₹8,900',
    discount: 18,
    rating: 4.6,
    reviews: 36,
  },
  {
    id: 'apparel-new-ivory-sharara',
    href: '/apparels/salwar-suits',
    name: 'Ivory Chanderi Sharara Set',
    category: 'Sharara',
    image: '/Apparels/Salwar/salwar5.png',
    price: '₹11,980',
    mrp: '₹13,500',
    discount: 11,
    rating: 4.7,
    reviews: 31,
  },
  {
    id: 'apparel-new-pastel-kurta',
    href: '/apparels/kurtas',
    name: 'Pastel Mul Kurta Set',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta6.png',
    price: '₹4,290',
    mrp: '₹5,100',
    discount: 15,
    rating: 4.5,
    reviews: 58,
  },
  {
    id: 'apparel-new-emerald-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Emerald Silk Anarkali',
    category: 'Anarkali',
    image: '/Apparels/Salwar/salwar4.png',
    price: '₹13,750',
    mrp: '₹15,900',
    discount: 13,
    rating: 4.8,
    reviews: 24,
  },
  {
    id: 'apparel-new-rani-lehenga',
    href: '/apparels/lehengas',
    name: 'Rani Pink Festive Lehenga',
    category: 'Lehenga',
    image: '/Apparels/Lehengas/Lehenga4.png',
    price: '₹32,400',
    mrp: '₹38,500',
    discount: 15,
    rating: 4.7,
    reviews: 19,
  },
];

export const APPAREL_SELLING_FAST: (ApparelProduct & { stock: number })[] = [
  {
    id: 'apparel-fast-rani-kurta',
    href: '/apparels/kurtas',
    name: 'Rani Pink Silk Kurta',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta2.png',
    price: '₹6,900',
    stock: 2,
  },
  {
    id: 'apparel-fast-emerald-anarkali',
    href: '/apparels/salwar-suits',
    name: 'Emerald Zari Anarkali',
    category: 'Anarkali',
    image: '/Apparels/Salwar/Salwar1.png',
    price: '₹11,400',
    stock: 1,
  },
  {
    id: 'apparel-fast-coral-lehenga',
    href: '/apparels/lehengas',
    name: 'Coral Chikankari Lehenga',
    category: 'Lehenga',
    image: '/Apparels/Lehengas/Lehenga1.png',
    price: '₹38,600',
    stock: 3,
  },
  {
    id: 'apparel-fast-mustard-churidar',
    href: '/apparels/salwar-suits',
    name: 'Mustard Gota Churidar',
    category: 'Churidar',
    image: '/Apparels/Salwar/salwar6.png',
    price: '₹7,800',
    stock: 4,
  },
  {
    id: 'apparel-fast-indigo-sharara',
    href: '/apparels/salwar-suits',
    name: 'Indigo Block-Print Sharara',
    category: 'Sharara',
    image: '/Apparels/Salwar/salwar5.png',
    price: '₹9,250',
    stock: 2,
  },
  {
    id: 'apparel-fast-ivory-kurta-2',
    href: '/apparels/kurtas',
    name: 'Ivory Pearl-Work Kurta',
    category: 'Kurta',
    image: '/Apparels/Kurta/Kurta7.png',
    price: '₹5,400',
    stock: 5,
  },
];

// Flat lookup: resolve any apparel id (across bestsellers / new /
// selling-fast) back to its product details. Used by the wishlist view.
const CATALOG: ApparelProduct[] = [
  ...APPAREL_BESTSELLERS,
  ...APPAREL_NEW_ARRIVALS,
  ...APPAREL_SELLING_FAST,
];

export function getApparelProduct(id: string): ApparelProduct | undefined {
  return CATALOG.find((p) => p.id === id);
}

export function isApparelId(id: string): boolean {
  return id.startsWith('apparel-');
}
