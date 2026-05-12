import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../store/AppProvider'
import type { Product } from '../types'
import { cn, formatIDR } from '../lib/utils'
import { Button } from './Button'
import { Stars } from './Stars'

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, wishlist, addToCart } = useApp()
  const wished = wishlist.includes(product.id)

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-velaril-gray-100 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-soft">
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-square overflow-hidden bg-velaril-gray-50">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/products/${product.id}`} className="block">
              <h3 className="truncate text-sm font-semibold tracking-tight text-velaril-black">{product.name}</h3>
            </Link>
            <p className="mt-1 text-sm font-medium text-velaril-black">{formatIDR(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition',
              wished
                ? 'border-velaril-black bg-velaril-black text-white'
                : 'border-velaril-gray-200 bg-white text-velaril-black hover:bg-velaril-gray-50',
            )}
            aria-label="Tambah ke wishlist"
          >
            <Heart className={cn('h-4 w-4', wished && 'fill-white')} />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Stars value={product.rating} />
            <span className="text-xs text-velaril-gray-500">({product.reviewCount})</span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              addToCart({
                productId: product.id,
                size: product.sizes.includes('M') ? 'M' : product.sizes[0],
                color: product.colors[0].name,
              })
            }
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      {product.isBestSeller && (
        <div className="absolute left-3 top-3 rounded-full bg-velaril-black px-3 py-1 text-xs font-semibold text-white">
          Best Seller
        </div>
      )}
      {product.isFeatured && !product.isBestSeller && (
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-velaril-black ring-1 ring-velaril-gray-200">
          Unggulan
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/80 to-transparent opacity-0 transition group-hover:opacity-100" />
    </div>
  )
}

