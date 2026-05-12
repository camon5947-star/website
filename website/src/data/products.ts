import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 'vlr-001',
    name: 'Velaril Noir Overshirt',
    price: 389000,
    category: 'Outerwear',
    tags: ['minimal', 'urban', 'unisex'],
    images: ['/products/velaril-1.jpg', '/products/velaril-1b.jpg'],
    colors: [
      { name: 'Hitam', hex: '#0B0B0E' },
      { name: 'Abu', hex: '#A1A1AA' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Overshirt dengan potongan boxy yang clean, bahan twill lembut, dan detail jahitan presisi. Cocok untuk layering cepat—tetap rapi, tetap nyaman.',
    details: [
      'Bahan: cotton twill premium',
      'Potongan: relaxed boxy',
      'Kancing matte anti-glare',
      'Saku depan dua sisi',
    ],
    rating: 4.8,
    reviewCount: 214,
    reviews: [
      {
        id: 'r1',
        name: 'Dina',
        rating: 5,
        date: '2026-03-18',
        comment: 'Bahan tebal tapi adem. Fit-nya cakep buat daily.',
      },
      {
        id: 'r2',
        name: 'Raka',
        rating: 4,
        date: '2026-02-01',
        comment: 'Kualitas oke, warna hitamnya deep. Pengiriman cepat.',
      },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: 'vlr-002',
    name: 'Velaril Slate Knit Tee',
    price: 249000,
    category: 'Tops',
    tags: ['soft', 'everyday'],
    images: ['/products/velaril-2.jpg', '/products/velaril-2b.jpg'],
    colors: [
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Abu', hex: '#D4D4D8' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Kaos knit halus dengan tekstur subtle. Tampilan minimal, feel premium. Dipakai sendiri clean, untuk layering juga rapi.',
    details: [
      'Bahan: knit cotton blend',
      'Rib leher anti-melorot',
      'Jahitan bahu diperkuat',
      'Finishing super soft',
    ],
    rating: 4.7,
    reviewCount: 162,
    reviews: [
      {
        id: 'r1',
        name: 'Nabila',
        rating: 5,
        date: '2026-04-10',
        comment: 'Lembut banget, nggak panas. Potongan pas.',
      },
    ],
    isFeatured: true,
  },
  {
    id: 'vlr-003',
    name: 'Velaril Mono Tailored Pants',
    price: 459000,
    category: 'Bottoms',
    tags: ['tailored', 'smart'],
    images: ['/products/velaril-3.jpg', '/products/velaril-3b.jpg'],
    colors: [
      { name: 'Hitam', hex: '#0B0B0E' },
      { name: 'Stone', hex: '#E5E7EB' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Celana tailored dengan struktur ringan dan siluet clean. Pinggang fleksibel, jatuh kainnya tegas—cocok untuk kerja atau hangout.',
    details: [
      'Bahan: poly-viscose blend',
      'Pinggang semi-elastis',
      'Hidden hook + zipper',
      'Straight taper fit',
    ],
    rating: 4.6,
    reviewCount: 98,
    reviews: [
      {
        id: 'r1',
        name: 'Fikri',
        rating: 5,
        date: '2026-01-22',
        comment: 'Nyaman buat seharian. Looks-nya mahal.',
      },
    ],
    isBestSeller: true,
  },
  {
    id: 'vlr-004',
    name: 'Velaril Greyline Hoodie',
    price: 399000,
    category: 'Tops',
    tags: ['cozy', 'street'],
    images: ['/products/velaril-4.jpg', '/products/velaril-4b.jpg'],
    colors: [
      { name: 'Abu', hex: '#9CA3AF' },
      { name: 'Hitam', hex: '#0B0B0E' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Hoodie dengan cutting clean (tanpa ribet), hood tegas, dan bahan fleece yang lembut. Minimalist streetwear untuk semua mood.',
    details: [
      'Bahan: fleece brushed',
      'Kantong kangaroo rapi',
      'Hood struktur tegas',
      'Rib elastis premium',
    ],
    rating: 4.5,
    reviewCount: 121,
    reviews: [
      {
        id: 'r1',
        name: 'Salsa',
        rating: 4,
        date: '2026-03-04',
        comment: 'Nyaman, hangat. Abu-nya cakep.',
      },
    ],
    isFeatured: true,
  },
  {
    id: 'vlr-005',
    name: 'Velaril Minimal Tote',
    price: 179000,
    category: 'Accessories',
    tags: ['carry', 'daily'],
    images: ['/products/velaril-5.jpg', '/products/velaril-5b.jpg'],
    colors: [
      { name: 'Hitam', hex: '#0B0B0E' },
      { name: 'Putih', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Tote bag kanvas tebal dengan desain super clean. Untuk laptop, buku, atau daily essentials—tetap ringan dan rapi.',
    details: [
      'Bahan: canvas tebal',
      'Kompartemen dalam',
      'Strap nyaman',
      'Branding tonal minimal',
    ],
    rating: 4.4,
    reviewCount: 67,
    reviews: [
      {
        id: 'r1',
        name: 'Hana',
        rating: 4,
        date: '2026-02-11',
        comment: 'Kanvasnya tebal, muat banyak. Simple.',
      },
    ],
  },
  {
    id: 'vlr-006',
    name: 'Velaril Rib Longsleeve',
    price: 279000,
    category: 'Tops',
    tags: ['layering', 'clean'],
    images: ['/products/velaril-6.jpg', '/products/velaril-6b.jpg'],
    colors: [
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Hitam', hex: '#0B0B0E' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Longsleeve rib yang fit-nya rapi dan elastis. Cocok untuk base layer—tetap clean untuk dipakai sendiri.',
    details: [
      'Bahan: rib cotton stretch',
      'Cutting slim relaxed',
      'Tidak mudah menerawang (putih)',
      'Mudah dipadukan',
    ],
    rating: 4.6,
    reviewCount: 73,
    reviews: [
      {
        id: 'r1',
        name: 'Yusuf',
        rating: 5,
        date: '2026-04-02',
        comment: 'Enak banget buat layering. Bahannya kualitas.',
      },
    ],
    isBestSeller: true,
  },
  {
    id: 'vlr-007',
    name: 'Velaril Utility Cap',
    price: 149000,
    category: 'Accessories',
    tags: ['cap', 'minimal'],
    images: ['/products/velaril-7.jpg', '/products/velaril-7b.jpg'],
    colors: [
      { name: 'Hitam', hex: '#0B0B0E' },
      { name: 'Abu', hex: '#D4D4D8' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Cap dengan bentuk clean dan brim yang pas. Branding minimal tonal. Pilihan aman untuk upgrade outfit tanpa usaha.',
    details: ['Adjustable strap', 'Material twill', 'Ventilasi halus'],
    rating: 4.3,
    reviewCount: 41,
    reviews: [
      {
        id: 'r1',
        name: 'Rio',
        rating: 4,
        date: '2026-01-29',
        comment: 'Fit-nya oke, gampang dipaduin.',
      },
    ],
  },
  {
    id: 'vlr-008',
    name: 'Velaril Mono Skirt (Unisex Wrap)',
    price: 359000,
    category: 'Bottoms',
    tags: ['statement', 'clean'],
    images: ['/products/velaril-8.jpg', '/products/velaril-8b.jpg'],
    colors: [
      { name: 'Stone', hex: '#E5E7EB' },
      { name: 'Hitam', hex: '#0B0B0E' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Wrap skirt unisex dengan siluet clean dan struktur ringan. Statement piece yang tetap minimal—nyaman untuk daily atau event.',
    details: ['Wrap adjust', 'Kain jatuh rapi', 'Side tie yang kuat'],
    rating: 4.5,
    reviewCount: 52,
    reviews: [
      {
        id: 'r1',
        name: 'Ayu',
        rating: 5,
        date: '2026-03-20',
        comment: 'Unik tapi tetap clean. Love the vibe.',
      },
    ],
    isFeatured: true,
  },
]

export const categories = ['Outerwear', 'Tops', 'Bottoms', 'Accessories'] as const
