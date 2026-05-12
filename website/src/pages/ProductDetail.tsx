import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Stars } from '../components/Stars'
import { products } from '../data/products'
import { cn, formatIDR } from '../lib/utils'
import { useApp } from '../store/AppProvider'
import type { Size } from '../types'

export function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { addToCart, toggleWishlist, wishlist } = useApp()
  const wished = product ? wishlist.includes(product.id) : false

  const [imgIdx, setImgIdx] = useState(0)
  const [size, setSize] = useState<Size>('M')
  const [color, setColor] = useState<string>('')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (!product) return
    setImgIdx(0)
    setSize(product.sizes.includes('M') ? 'M' : product.sizes[0])
    setColor(product.colors[0]?.name ?? '')
    setQty(1)
  }, [product])

  if (!product) {
    return (
      <div className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
        <h1 className="text-xl font-semibold">Produk tidak ditemukan</h1>
        <p className="mt-2 text-sm text-velaril-gray-600">Kembali ke halaman produk untuk melihat katalog.</p>
        <div className="mt-4">
          <Link to="/products">
            <Button variant="outline">Kembali</Button>
          </Link>
        </div>
      </div>
    )
  }

  const currentImage = product.images[Math.min(imgIdx, product.images.length - 1)]

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="overflow-hidden rounded-3xl border border-velaril-gray-100 bg-velaril-gray-50">
            <img src={currentImage} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.slice(0, 4).map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setImgIdx(i)}
                className={cn(
                  'overflow-hidden rounded-2xl border bg-velaril-gray-50 transition',
                  i === imgIdx ? 'border-velaril-black' : 'border-velaril-gray-200 hover:border-velaril-gray-300',
                )}
              >
                <img src={img} alt={`${product.name} ${i + 1}`} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-velaril-gray-500">
              {product.category}
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">{product.name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <div className="text-2xl font-semibold">{formatIDR(product.price)}</div>
              <div className="flex items-center gap-2">
                <Stars value={product.rating} />
                <span className="text-sm text-velaril-gray-600">
                  {product.rating.toFixed(1)} • {product.reviewCount} review
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-velaril-gray-600">{product.description}</p>

          {/* Options */}
          <div className="grid gap-4 rounded-3xl border border-velaril-gray-100 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <div>
              <div className="text-sm font-semibold">Pilih size</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-sm font-medium transition',
                      s === size ? 'border-velaril-black bg-velaril-black text-white' : 'border-velaril-gray-200 bg-white',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold">Pilih warna</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={cn(
                      'flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition',
                      c.name === color
                        ? 'border-velaril-black bg-velaril-black text-white'
                        : 'border-velaril-gray-200 bg-white',
                    )}
                  >
                    <span className="h-3 w-3 rounded-full" style={{ background: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Qty</div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-2xl border border-velaril-gray-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setQty((v) => Math.max(1, v - 1))}
                    className="rounded-xl p-2 hover:bg-velaril-gray-100"
                    aria-label="Kurangi"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="min-w-10 text-center text-sm font-semibold">{qty}</div>
                  <button
                    type="button"
                    onClick={() => setQty((v) => Math.min(99, v + 1))}
                    className="rounded-xl p-2 hover:bg-velaril-gray-100"
                    aria-label="Tambah"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition',
                  wished
                    ? 'border-velaril-black bg-velaril-black text-white'
                    : 'border-velaril-gray-200 bg-white text-velaril-black hover:bg-velaril-gray-50',
                )}
                aria-label="Wishlist"
              >
                <Heart className={cn('h-4 w-4', wished && 'fill-white')} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => addToCart({ productId: product.id, size, color, qty })}
              >
                <ShoppingBag className="h-4 w-4" /> Add to cart
              </Button>
              <Link to="/checkout">
                <Button
                  className="w-full"
                  onClick={() => addToCart({ productId: product.id, size, color, qty })}
                >
                  Checkout cepat
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-3 rounded-3xl border border-velaril-gray-100 bg-white p-5">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-4 w-4 text-velaril-gray-600" />
              <span className="text-velaril-gray-600">Pengiriman cepat & tracking</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <ShieldCheck className="h-4 w-4 text-velaril-gray-600" />
              <span className="text-velaril-gray-600">Garansi kualitas (7 hari)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
          <h2 className="text-lg font-semibold">Detail produk</h2>
          <ul className="mt-3 space-y-2 text-sm text-velaril-gray-600">
            {product.details.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-velaril-black" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
          <h2 className="text-lg font-semibold">Review & rating</h2>
          <div className="mt-2 flex items-center gap-3">
            <div className="text-3xl font-semibold">{product.rating.toFixed(1)}</div>
            <div className="space-y-1">
              <Stars value={product.rating} />
              <div className="text-sm text-velaril-gray-600">{product.reviewCount} review</div>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {product.reviews.slice(0, 3).map((r) => (
              <div key={r.id} className="rounded-2xl border border-velaril-gray-100 bg-velaril-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{r.name}</div>
                  <Stars value={r.rating} />
                </div>
                <div className="mt-1 text-xs text-velaril-gray-500">{r.date}</div>
                <p className="mt-2 text-sm text-velaril-gray-700">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
