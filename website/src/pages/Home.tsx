import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { Button } from '../components/Button'
import { ProductCard } from '../components/ProductCard'

export function Home() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 4)
  const best = products.filter((p) => p.isBestSeller).slice(0, 4)

  return (
    <div className="space-y-10">
      {/* Hero / Banner Promo */}
      <section className="relative overflow-hidden rounded-3xl border border-velaril-gray-100 bg-gradient-to-br from-white via-velaril-gray-50 to-white shadow-soft">
        <div className="absolute inset-0 opacity-[0.55] [background:radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,0,0,0.06),transparent_50%)]" />
        <div className="relative grid gap-6 p-6 md:grid-cols-2 md:items-center md:p-10">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-velaril-gray-200 bg-white px-3 py-1 text-xs font-semibold text-velaril-gray-700">
              <Sparkles className="h-3.5 w-3.5" />
              COMONG SOON BRAND VELARIL.ID 
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-velaril-black md:text-5xl">
              VELARIL.ID
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-velaril-gray-600 md:text-base">
              Fashion yang simple, elegan, dan nyaman untuk kalangan anak muda yang ingin tampil stylish tanpa ribet, bahan 100% cotton combed, cocok untuk segala aktifitas.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products">
                <Button size="lg">
                  Belanja sekarang <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline">
                  Tentang Velaril.id
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl bg-velaril-black">
                <img
                  src={products[0]?.images[0]}
                  alt="Promo"
                  className="h-full w-full object-cover opacity-90"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4">
                <div className="overflow-hidden rounded-3xl bg-velaril-gray-100">
                  <img
                    src={products[1]?.images[0]}
                    alt="Promo"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-3xl bg-velaril-gray-100">
                  <img
                    src={products[2]?.images[0]}
                    alt="Promo"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-velaril-black/10 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Produk unggulan</h2>
            <p className="text-sm text-velaril-gray-600">Pilihan kurasi untuk vibe clean & minimal.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-velaril-black hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Seller */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">NEW </h2>

          </div>
          <Link to="/products" className="text-sm font-semibold text-velaril-black hover:underline">
            Explore
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {best.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

