export type Size = 'S' | 'M' | 'L' | 'XL'

export type ProductReview = {
  id: string
  name: string
  rating: number // 1-5
  date: string
  comment: string
}

export type Product = {
  id: string
  name: string
  price: number
  category: 'Outerwear' | 'Tops' | 'Bottoms' | 'Accessories'
  tags: string[]
  images: string[]
  colors: { name: string; hex: string }[]
  sizes: Size[]
  description: string
  details: string[]
  rating: number
  reviewCount: number
  reviews: ProductReview[]
  isFeatured?: boolean
  isBestSeller?: boolean
}

export type CartItem = {
  productId: string
  qty: number
  size: Size
  color: string // color name
}

export type User = {
  id: string
  name: string
  email: string
}

