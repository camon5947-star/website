import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem, Size, User } from '../types'
import { readJSON, writeJSON } from '../lib/storage'

type AppState = {
  user: User | null
  cart: CartItem[]
  wishlist: string[]
}

type AppActions = {
  login: (email: string, name?: string) => void
  register: (email: string, name: string) => void
  logout: () => void

  addToCart: (input: { productId: string; size: Size; color: string; qty?: number }) => void
  setQty: (productId: string, size: Size, color: string, qty: number) => void
  removeFromCart: (productId: string, size: Size, color: string) => void
  clearCart: () => void

  toggleWishlist: (productId: string) => void
}

type AppContextValue = AppState & AppActions

const AppContext = createContext<AppContextValue | null>(null)

const LS_CART = 'velaril_cart'
const LS_WISHLIST = 'velaril_wishlist'
const LS_USER = 'velaril_user'

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readJSON<User | null>(LS_USER, null))
  const [cart, setCart] = useState<CartItem[]>(() => readJSON<CartItem[]>(LS_CART, []))
  const [wishlist, setWishlist] = useState<string[]>(() => readJSON<string[]>(LS_WISHLIST, []))

  useEffect(() => writeJSON(LS_USER, user), [user])
  useEffect(() => writeJSON(LS_CART, cart), [cart])
  useEffect(() => writeJSON(LS_WISHLIST, wishlist), [wishlist])

  const actions: AppActions = useMemo(
    () => ({
      login: (email, name) => {
        setUser({ id: `usr_${Math.random().toString(16).slice(2)}`, email, name: name ?? 'Velaril Member' })
      },
      register: (email, name) => {
        setUser({ id: `usr_${Math.random().toString(16).slice(2)}`, email, name })
      },
      logout: () => setUser(null),

      addToCart: ({ productId, size, color, qty = 1 }) => {
        setCart((prev) => {
          const idx = prev.findIndex((i) => i.productId === productId && i.size === size && i.color === color)
          if (idx >= 0) {
            const next = [...prev]
            next[idx] = { ...next[idx], qty: Math.min(99, next[idx].qty + qty) }
            return next
          }
          return [...prev, { productId, size, color, qty }]
        })
      },
      setQty: (productId, size, color, qty) => {
        setCart((prev) =>
          prev
            .map((i) => (i.productId === productId && i.size === size && i.color === color ? { ...i, qty } : i))
            .filter((i) => i.qty > 0),
        )
      },
      removeFromCart: (productId, size, color) => {
        setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size && i.color === color)))
      },
      clearCart: () => setCart([]),

      toggleWishlist: (productId) => {
        setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [productId, ...prev]))
      },
    }),
    [],
  )

  const value: AppContextValue = useMemo(() => ({ user, cart, wishlist, ...actions }), [user, cart, wishlist, actions])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

