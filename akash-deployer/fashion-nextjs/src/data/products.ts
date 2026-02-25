// Product data - Optimized for client/server component consumption
export interface Product {
  id: string
  name: string
  category: string
  price: number
  currency: string
  image: string
  imageHover?: string
  badge?: string
  badgeColor?: 'primary' | 'white' | 'default'
  materials?: string
}

// All products from catalog (27 total)
export const featuredProducts: Product[] = [
  // Short Frocks (4 products)
  {
    id: '1',
    name: 'Pastel Blossom Frock',
    category: 'Short Frocks',
    price: 1299,
    currency: '₹',
    image: '/catalog-images/short_frocks/short_frocks_1.jpg',
    badge: 'Best Seller',
    badgeColor: 'default',
    materials: 'Organic Cotton',
  },
  {
    id: '9',
    name: 'Daisy Meadow Frock',
    category: 'Short Frocks',
    price: 1199,
    currency: '₹',
    image: '/catalog-images/short_frocks/short_frocks_2.jpg',
    materials: 'Cotton Blend',
  },
  {
    id: '10',
    name: 'Sunflower Garden Frock',
    category: 'Short Frocks',
    price: 1399,
    currency: '₹',
    image: '/catalog-images/short_frocks/short_frocks_3.jpg',
    badge: 'New',
    badgeColor: 'primary',
    materials: 'Linen',
  },
  {
    id: '11',
    name: 'Petal Soft Frock',
    category: 'Short Frocks',
    price: 1099,
    currency: '₹',
    image: '/catalog-images/short_frocks/short_frocks_4.jpg',
    materials: 'Rayon',
  },
  
  // Palazzos (3 products)
  {
    id: '2',
    name: 'Flowing Palazzo',
    category: 'Palazzos',
    price: 999,
    currency: '₹',
    image: '/catalog-images/palazzos/palazzos_2.jpg',
    materials: 'Modal Fabric',
  },
  {
    id: '12',
    name: 'River Breeze Palazzo',
    category: 'Palazzos',
    price: 899,
    currency: '₹',
    image: '/catalog-images/palazzos/palazzos_1.jpg',
    materials: 'Cotton',
  },
  {
    id: '13',
    name: 'Moonlight Palazzo',
    category: 'Palazzos',
    price: 1099,
    currency: '₹',
    image: '/catalog-images/palazzos/palazzos_3.jpg',
    badge: 'Trending',
    badgeColor: 'default',
    materials: 'Silk Blend',
  },
  
  // Nighties (3 products)
  {
    id: '3',
    name: 'Silk Dream Nightie',
    category: 'Nighties',
    price: 799,
    currency: '₹',
    image: '/catalog-images/nighties/nighties_1.jpg',
    badge: 'New',
    badgeColor: 'primary',
    materials: 'Pure Silk',
  },
  {
    id: '14',
    name: 'Starlight Nightie',
    category: 'Nighties',
    price: 699,
    currency: '₹',
    image: '/catalog-images/nighties/nighties_2.jpg',
    materials: 'Cotton Satin',
  },
  {
    id: '15',
    name: 'Dreams of Silk Nightie',
    category: 'Nighties',
    price: 899,
    currency: '₹',
    image: '/catalog-images/nighties/nighties_3.jpg',
    materials: 'Modal Silk',
  },
  
  // Night Suits (4 products)
  {
    id: '4',
    name: 'Midnight Night Suit',
    category: 'Night Suits',
    price: 1499,
    currency: '₹',
    image: '/catalog-images/night_suits/night_suits_2.jpg',
    materials: 'Cotton Blend',
  },
  {
    id: '16',
    name: 'Moonlit Comfort Night Suit',
    category: 'Night Suits',
    price: 1399,
    currency: '₹',
    image: '/catalog-images/night_suits/night_suits_1.jpg',
    badge: 'Best Seller',
    badgeColor: 'default',
    materials: 'Pure Cotton',
  },
  {
    id: '17',
    name: 'Starry Night Suit',
    category: 'Night Suits',
    price: 1599,
    currency: '₹',
    image: '/catalog-images/night_suits/night_suits_3.jpg',
    materials: 'Rayon Blend',
  },
  {
    id: '18',
    name: 'Cozy Dreams Night Suit',
    category: 'Night Suits',
    price: 1299,
    currency: '₹',
    image: '/catalog-images/night_suits/night_suits_4.jpg',
    materials: 'Cotton Modal',
  },
  
  // Plazzo Sets (4 products)
  {
    id: '5',
    name: 'Coordinated Plazzo Set',
    category: 'Plazzo Sets',
    price: 1799,
    currency: '',
    image: '/catalog-images/plazzo_sets/plazzo_sets_3.jpg',
    badge: 'Handcrafted',
    badgeColor: 'default',
    materials: 'Rayon Blend',
  },
  {
    id: '19',
    name: 'Summer Breeze Set',
    category: 'Plazzo Sets',
    price: 1699,
    currency: '₹',
    image: '/catalog-images/plazzo_sets/plazzo_sets_1.jpg',
    materials: 'Cotton',
  },
  {
    id: '20',
    name: 'Evening Elegance Set',
    category: 'Plazzo Sets',
    price: 1999,
    currency: '₹',
    image: '/catalog-images/plazzo_sets/plazzo_sets_2.jpg',
    badge: 'New',
    badgeColor: 'primary',
    materials: 'Silk Blend',
  },
  {
    id: '21',
    name: 'Graceful Flow Set',
    category: 'Plazzo Sets',
    price: 1899,
    currency: '₹',
    image: '/catalog-images/plazzo_sets/plazzo_sets_4.jpg',
    materials: 'Linen',
  },
  
  // Co Ord Sets (3 products)
  {
    id: '6',
    name: 'Matched Co Ord Set',
    category: 'Co Ord Sets',
    price: 1999,
    currency: '₹',
    image: '/catalog-images/co_ord_sets/co_ord_sets_2.jpg',
    badge: 'Trending',
    badgeColor: 'default',
    materials: 'Cotton',
  },
  {
    id: '22',
    name: 'Perfect Pair Co Ord',
    category: 'Co Ord Sets',
    price: 1899,
    currency: '₹',
    image: '/catalog-images/co_ord_sets/co_ord_sets_1.jpg',
    materials: 'Rayon',
  },
  {
    id: '23',
    name: 'Harmony Co Ord Set',
    category: 'Co Ord Sets',
    price: 2099,
    currency: '₹',
    image: '/catalog-images/co_ord_sets/co_ord_sets_3.jpg',
    badge: 'Best Seller',
    badgeColor: 'default',
    materials: 'Cotton Silk',
  },
  
  // Long Frocks (3 products)
  {
    id: '7',
    name: 'Floor-Length Frock',
    category: 'Long Frocks',
    price: 2299,
    currency: '₹',
    image: '/catalog-images/long_frocks/long_frocks_3.jpg',
    badge: 'Best Seller',
    badgeColor: 'default',
    materials: 'Rayon',
  },
  {
    id: '24',
    name: 'Ethereal Grace Frock',
    category: 'Long Frocks',
    price: 2499,
    currency: '₹',
    image: '/catalog-images/long_frocks/long_frocks_1.jpg',
    materials: 'Silk',
  },
  {
    id: '25',
    name: 'Cascading Beauty Frock',
    category: 'Long Frocks',
    price: 2199,
    currency: '₹',
    image: '/catalog-images/long_frocks/long_frocks_2.jpg',
    badge: 'New',
    badgeColor: 'primary',
    materials: 'Chiffon',
  },
  
  // Kurthi Sets (3 products)
  {
    id: '8',
    name: 'Classic Kurthi Set',
    category: 'Kurthi Sets',
    price: 1599,
    currency: '₹',
    image: '/catalog-images/kurthi_sets/kurthi_sets_2.jpg',
    badge: 'New',
    badgeColor: 'primary',
    materials: 'Cotton Blend',
  },
  {
    id: '26',
    name: 'Traditional Elegance Set',
    category: 'Kurthi Sets',
    price: 1799,
    currency: '₹',
    image: '/catalog-images/kurthi_sets/kurthi_sets_1.jpg',
    materials: 'Pure Cotton',
  },
  {
    id: '27',
    name: 'Royal Heritage Set',
    category: 'Kurthi Sets',
    price: 1999,
    currency: '₹',
    image: '/catalog-images/kurthi_sets/kurthi_sets_3.jpg',
    badge: 'Best Seller',
    badgeColor: 'default',
    materials: 'Cotton Silk',
  },
]

export interface Category {
  id: string
  name: string
  subtitle: string
  image: string
  slug: string
}

export const categories: Category[] = [
  {
    id: 'short-frocks',
    name: 'Short Frocks',
    subtitle: 'Breezy & Beautiful',
    image: '/catalog-images/short_frocks/short_frocks_1.jpg',
    slug: 'short-frocks',
  },
  {
    id: 'palazzos',
    name: 'Palazzos',
    subtitle: 'Flow with Grace',
    image: '/catalog-images/palazzos/palazzos_1.jpg',
    slug: 'palazzos',
  },
  {
    id: 'nighties',
    name: 'Nighties',
    subtitle: 'Dream in Comfort',
    image: '/catalog-images/nighties/nighties_1.jpg',
    slug: 'nighties',
  },
  {
    id: 'night-suits',
    name: 'Night Suits',
    subtitle: 'Dream Sets',
    image: '/catalog-images/night_suits/night_suits_1.jpg',
    slug: 'night-suits',
  },
  {
    id: 'plazzo-sets',
    name: 'Plazzo Sets',
    subtitle: 'Coordinated Style',
    image: '/catalog-images/plazzo_sets/plazzo_sets_1.jpg',
    slug: 'plazzo-sets',
  },
  {
    id: 'co-ord-sets',
    name: 'Co Ord Sets',
    subtitle: 'Match Made',
    image: '/catalog-images/co_ord_sets/co_ord_sets_1.jpg',
    slug: 'co-ord-sets',
  },
  {
    id: 'long-frocks',
    name: 'Long Frocks',
    subtitle: 'Elegant Flow',
    image: '/catalog-images/long_frocks/long_frocks_2.jpg',
    slug: 'long-frocks',
  },
  {
    id: 'kurthi-sets',
    name: 'Kurthi Sets',
    subtitle: 'Modern Tradition',
    image: '/catalog-images/kurthi_sets/kurthi_sets_1.jpg',
    slug: 'kurthi-sets',
  },
]
