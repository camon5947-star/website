import { Heart, HelpCircle, Home, Info, Phone, ShoppingBag, ShoppingCart, Sparkles } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../lib/utils'
import { useApp } from '../store/AppProvider'

const nav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/products', label: 'Produk', icon: ShoppingBag },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/cart', label: 'Cart', icon: ShoppingCart },
]

const extra = [
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Phone },
  { to: '/faq', label: 'FAQ', icon: HelpCircle },
]

export function Sidebar() {
  const { cart, wishlist } = useApp()

  return (
    <aside className="hidden h-dvh w-[280px] shrink-0 border-r border-white/10 bg-velaril-black text-white lg:block">
      <div className="flex h-full flex-col p-5">
        <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">VELARIL</div>
            <div className="text-xs text-white/60">simple • elegan • clean</div>
          </div>
        </div>

        <div className="mt-6 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon
            const badge =
              item.to === '/cart'
                ? cart.reduce((a, b) => a + b.qty, 0)
                : item.to === '/wishlist'
                  ? wishlist.length
                  : 0

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between rounded-xl px-3 py-2 text-sm transition',
                    isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white',
                  )
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {badge > 0 && (
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold text-white">
                    {badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </div>

        <div className="mt-6 border-t border-white/10 pt-4">
          <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Info</div>
          <div className="space-y-1">
            {extra.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition',
                      isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white',
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </div>

        <div className="mt-auto rounded-2xl bg-white/5 p-4">
          <div className="text-sm font-semibold">Promo Mingguan</div>
          <div className="mt-1 text-xs text-white/60">
            Gratis ongkir & voucher s/d 15%. Checkout cepat, mood tetap clean.
          </div>
        </div>
      </div>
    </aside>
  )
}

