import type { Product } from '../types';

// Add, edit or remove products here. Each size is a variant with its own
// price, bottle image and stock status. Set inStock to false for "Sold Out".
// Image paths point to files in /public/images.
export const products: Product[] = [
  {
    id: 'bioenzyme-floor-cleaner',
    name: 'Bioenzyme Floor Cleaner',
    category: 'Home cleaning',
    description: 'A plant-based floor cleaner that breaks down grime and odour without harsh chemicals.',
    accent: '#f6e7c1',
    variants: [
      { size: '500 ml', price: 250, image: '/images/floor-cleaner-500ml.jpg', inStock: true },
      { size: '1 L', price: 450, image: '/images/floor-cleaner-1l.jpg', inStock: true },
      { size: '5 L', price: 1900, image: '/images/floor-cleaner-5l.jpg', inStock: false },
    ],
  },
  {
    id: 'bioenzyme-farm-liquid',
    name: 'Bioenzyme Farm Liquid',
    category: 'Farm care',
    description: 'A fermented bioenzyme liquid for soil health and plant growth. Dilute before use.',
    accent: '#dcebd3',
    variants: [
      { size: '1 L', price: 380, image: '/images/farm-liquid-1l.jpg', inStock: true },
      { size: '5 L', price: 1600, image: '/images/farm-liquid-5l.jpg', inStock: true },
    ],
  },
];
