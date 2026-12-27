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
  {
    id: 'soaps',
    name: 'Soaps',
    category: 'Personal care',
    description: 'Description coming soon.',
    accent: '#dff0ee',
    variants: [
      { size: '100 g', price: 120, image: '/images/soap-100g.jpg', inStock: true },
    ],
  },
  {
    id: 'moisturizers',
    name: 'Moisturizers',
    category: 'Personal care',
    description: 'Description coming soon.',
    accent: '#f3e3ea',
    variants: [
      { size: '100 ml', price: 300, image: '/images/moisturizer-100ml.jpg', inStock: true },
    ],
  },
  {
    id: 'lip-balm',
    name: 'Lip Balm',
    category: 'Personal care',
    description: 'Description coming soon.',
    accent: '#f8dcd0',
    variants: [
      { size: '10 g', price: 150, image: '/images/lip-balm-10g.jpg', inStock: true },
    ],
  },
  {
    id: 'bathroom-cleaner',
    name: 'Bathroom Cleaner',
    category: 'Home cleaning',
    description: 'Description coming soon.',
    accent: '#dfe6f2',
    variants: [
      { size: '500 ml', price: 220, image: '/images/bathroom-cleaner-500ml.jpg', inStock: true },
    ],
  },
  {
    id: 'dish-washing-liquid',
    name: 'Dish Washing Liquid',
    category: 'Home cleaning',
    description: 'Description coming soon.',
    accent: '#e9e4f6',
    variants: [
      { size: '500 ml', price: 180, image: '/images/dish-wash-500ml.jpg', inStock: true },
    ],
  },
  {
    id: 'nutrified-compost',
    name: 'Nutrified Compost',
    category: 'Farm care',
    description: 'Description coming soon.',
    accent: '#e8dcc8',
    variants: [
      { size: '1 kg', price: 200, image: '/images/nutrified-compost-1kg.jpg', inStock: true },
    ],
  },
];