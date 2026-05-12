import { Heart, LogIn, LogOut, Search, ShoppingCart, User2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '../lib/utils'
import { useApp } from '../store/AppProvider'
import { Button } from './Button'

export function Topbar() {
  const { user, logout, cart, wishlist } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [q, setQ] = useState('')

  const totals = useMemo(
    () => ({
      cart: cart.reduce((a, b) => a + b.qty, 0),
      wishlist: wishlist.length,
    }),
    [cart, wishlist],
  )

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const query = q.trim()
    navigate(`/products${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-velaril-gray-100 bg-white/70 backdrop-blur lg:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 lg:px-6">
        <Link to="/" className="flex items-center gap-2 lg:hidden">
          <div className="h-9 w-9 rounded-xl bg-velaril-black" />
          <div className="text-sm font-semibold tracking-wide">VELARIL</div>
        </Link>

        <form
          onSubmit={submitSearch}
          className={cn(
            'flex flex-1 items-center gap-2 rounded-2xl border border-velaril-gray-200 bg-white px-3 py-2 transition',
            'focus-within:border-velaril-gray-300 focus-within:ring-2 focus-within:ring-velaril-gray-200',
          )}
        >
          <Search className="h-4 w-4 text-velaril-gray-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari produk, kategori, warna…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-velaril-gray-400"
          />
        </form>

        <nav className="flex items-center gap-2">
          <Link
            to="/wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-velaril-gray-200 bg-white hover:bg-velaril-gray-50"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4" />
            {totals.wishlist > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-velaril-black px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {totals.wishlist}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-velaril-gray-200 bg-white hover:bg-velaril-gray-50"
            aria-label="Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {totals.cart > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-velaril-black px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {totals.cart}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 lg:flex">
              <div className="hidden items-center gap-2 rounded-2xl border border-velaril-gray-200 bg-white px-3 py-2 text-sm lg:flex">
                <User2 className="h-4 w-4 text-velaril-gray-500" />
                <span className="max-w-[160px] truncate">{user.name}</span>
              </div>
              <Button variant="outline" onClick={logout}>
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </div>
          ) : (
            <Link to="/login" state={{ from: location.pathname }} className="hidden lg:block">
              <Button variant="outline">
                <LogIn className="h-4 w-4" /> Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

