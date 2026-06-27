import { Product } from '@/lib/types'

export const products: Product[] = [
  {
    id: 'tee-faith-black',
    name: 'Faith Tee',
    price: 34.99,
    description:
      'Bold faith statement tee in premium black cotton. Wear your conviction.',
    image: '/tee-faith-black.png',
    category: 'Tees',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'tee-saved-cream',
    name: 'Saved Tee',
    price: 34.99,
    description:
      'Cream-colored tee. Clean look, eternal message.',
    image: '/tee-saved-cream.png',
    category: 'Tees',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'tee-redeemed-white',
    name: 'Redeemed Tee',
    price: 36.99,
    description:
      'White tee with bold redeemed scripture graphic. A daily reminder.',
    image: '/tee-redeemed-white.svg',
    category: 'Tees',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'tee-blessed-navy',
    name: 'Blessed Tee',
    price: 34.99,
    description:
      'Navy blue tee. Blessings on display.',
    image: '/tee-blessed-navy.svg',
    category: 'Tees',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'hoodie-grace-olive',
    name: 'Grace Hoodie',
    price: 64.99,
    description:
      'Premium olive hoodie. Walk in grace, stay comfortable.',
    image: '/hoodie-grace-olive.png',
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'hoodie-faith-black',
    name: 'Faith Hoodie',
    price: 69.99,
    description:
      'Heavyweight black hoodie. Faith over fear across the chest.',
    image: '/hoodie-faith-black.svg',
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'hoodie-saved-cream',
    name: 'Saved Hoodie',
    price: 64.99,
    description:
      'Cream hoodie with saved graphic. Warmth for the body and soul.',
    image: '/hoodie-saved-cream.svg',
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
  {
    id: 'hoodie-redeemed-charcoal',
    name: 'Redeemed Hoodie',
    price: 69.99,
    description:
      'Charcoal heavyweight hoodie. Stand redeemed.',
    image: '/hoodie-redeemed-charcoal.svg',
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
  },
]

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
