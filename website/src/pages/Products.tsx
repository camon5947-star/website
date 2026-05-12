import { Filter, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { ProductCard } from '../components/ProductCard'
import { categories, products } from '../data/products'
import type { Size } from '../types'

const sizes: Size[] = ['S', 'M', 'L', 'XL']

export function Products() {
  const [params, setParams] = useSearchParams()
  const initialQ = params.get('q') ?? ''

  const [q, setQ] = useState(initialQ)
  const [category, setCategory] = useState<(typeof categories)[number] | 'All'>('All')
  const [size, setSize] = useState<Size | 'All'>('All')
  const [priceMin, setPriceMin] = useState<number | ''>('')
  const [priceMax, setPriceMax] = useState<number | ''>('')
  const [mobileFilters, setMobileFilters] = useState(false)

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (size !== 'All' && !p.sizes.includes(size)) return false
      if (typeof priceMin === 'number' && p.price < priceMin) return false
      if (typeof priceMax === 'number' && p.price > priceMax) return false
      if (!query) return true
      const hay = `${p.name} ${p.category} ${p.tags.join(' ')} ${p.colors.map((c) => c.name).join(' ')}`.toLowerCase()
      return hay.includes(query)
    })
  }, [q, category, size, priceMin, priceMax])

  function applyQueryToUrl() {
    const query = q.trim()
    if (query) setParams({ q: query })
    else setParams({})
  }

  function resetFilters() {
    setCategory('All')
    setSize('All')
    setPriceMin('')
    setPriceMax('')
  }

  const Filters = (
    <div className="space-y-5">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-velaril-gray-500">Kategori</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {(['All', ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={[
                'rounded-full border px-3 py-1.5 text-sm transition',
                c === category ? 'border-velaril-black bg-velaril-black text-white' : 'border-velaril-gray-200 bg-white',
              ].join(' ')}
            >
              {c === 'All' ? 'Semua' : c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-velaril-gray-500">Size</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {(['All', ...sizes] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={[
                'rounded-full border px-3 py-1.5 text-sm transition',
                s === size ? 'border-velaril-black bg-velaril-black text-white' : 'border-velaril-gray-200 bg-white',
              ].join(' ')}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-velaril-gray-500">Harga (IDR)</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <input
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value ? Number(e.target.value) : '')}
            placeholder="Min"
            inputMode="numeric"
            className="rounded-xl border border-velaril-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-velaril-gray-300 focus:ring-2 focus:ring-velaril-gray-200"
          />
          <input
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value ? Number(e.target.value) : '')}
            placeholder="Max"
            inputMode="numeric"
            className="rounded-xl border border-velaril-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-velaril-gray-300 focus:ring-2 focus:ring-velaril-gray-200"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1" onClick={resetFilters}>
          Reset
        </Button>
        <Button className="flex-1" onClick={() => setMobileFilters(false)}>
          Terapkan
        </Button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Produk</h1>
          <p className="text-sm text-velaril-gray-600">
            Search & filter cepat. Klik produk untuk lihat detail, size, warna, review.
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-velaril-gray-200 bg-white px-3 py-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={applyQueryToUrl}
              placeholder="Search…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-velaril-gray-400"
            />
            {q && (
              <button
                type="button"
                onClick={() => {
                  setQ('')
                  setParams({})
                }}
                className="rounded-lg p-1 text-velaril-gray-500 hover:bg-velaril-gray-100"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button variant="outline" className="lg:hidden" onClick={() => setMobileFilters(true)}>
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[84px] rounded-3xl border border-velaril-gray-100 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            {Filters}
          </div>
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-velaril-gray-600">
              Menampilkan <span className="font-semibold text-velaril-black">{filtered.length}</span> produk
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile filters modal */}
      {mobileFilters && (
        <div className="fixed inset-0 z-40 bg-black/30 p-4 lg:hidden" onClick={() => setMobileFilters(false)}>
          <div
            className="mx-auto w-full max-w-lg rounded-3xl bg-white p-5 shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="text-lg font-semibold">Filter</div>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="rounded-xl p-2 hover:bg-velaril-gray-100"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  )
}

