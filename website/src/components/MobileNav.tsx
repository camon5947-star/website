import { Heart, Home, ShoppingBag, ShoppingCart, User2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../lib/utils'
import { useApp } from '../store/AppProvider'

export function MobileNav() {
  const { cart, wishlist, user } = useApp()
  const cartCount = cart.reduce((a, b) => a + b.qty, 0)
  const wishCount = wishlist.length

  const items = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/products', label: 'Produk', icon: ShoppingBag },
    { to: '/wishlist', label: 'Wish', icon: Heart, badge: wishCount },
    { to: '/cart', label: 'Cart', icon: ShoppingCart, badge: cartCount },
    { to: user ? '/account' : '/login', label: 'Akun', icon: User2 },
  ] as const

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-velaril-gray-100 bg-white lg:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-5 px-2 py-2">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs transition',
                  isActive ? 'text-velaril-black' : 'text-velaril-gray-500',
                )
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
              {'badge' in item && (item.badge ?? 0) > 0 && (
                <span className="absolute right-3 top-1 rounded-full bg-velaril-black px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}

