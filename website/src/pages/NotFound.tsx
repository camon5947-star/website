import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <div className="rounded-3xl border border-velaril-gray-100 bg-white p-8 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-velaril-gray-600">Kembali ke Home atau browse produk.</p>
      <div className="mt-5 flex justify-center gap-2">
        <Link to="/">
          <Button>Home</Button>
        </Link>
        <Link to="/products">
          <Button variant="outline">Produk</Button>
        </Link>
      </div>
    </div>
  )
}

