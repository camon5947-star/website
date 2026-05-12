import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '../components/Button'

export function Contact() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-velaril-gray-100 bg-white p-8">
        <h1 className="text-2xl font-semibold tracking-tight">Contact</h1>
        <p className="mt-2 text-sm text-velaril-gray-600">Butuh bantuan? Hubungi tim Velaril.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-velaril-gray-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Mail className="h-4 w-4" /> Email
            </div>
            <div className="mt-2 text-sm text-velaril-gray-700">velarilidcs@gmail.com</div>
          </div>
          <div className="rounded-2xl bg-velaril-gray-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Phone className="h-4 w-4" /> WhatsApp
            </div>
            <div className="mt-2 text-sm text-velaril-gray-700">+62 813-7602-3240</div>
          </div>
          <div className="rounded-2xl bg-velaril-gray-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="h-4 w-4" /> Lokasi
            </div>
            <div className="mt-2 text-sm text-velaril-gray-700">Medan, Indonesia</div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-velaril-gray-100 bg-white p-8">
  
        <div className="mt-4 grid gap-3">
          <input
            placeholder="Nama"
            className="w-full rounded-xl border border-velaril-gray-200 px-3 py-2 text-sm outline-none focus:border-velaril-gray-300 focus:ring-2 focus:ring-velaril-gray-200"
          />
          <input
            placeholder="Email"
            type="email"
            className="w-full rounded-xl border border-velaril-gray-200 px-3 py-2 text-sm outline-none focus:border-velaril-gray-300 focus:ring-2 focus:ring-velaril-gray-200"
          />
          <textarea
            placeholder="Pesan"
            rows={5}
            className="w-full resize-none rounded-xl border border-velaril-gray-200 px-3 py-2 text-sm outline-none focus:border-velaril-gray-300 focus:ring-2 focus:ring-velaril-gray-200"
          />
          <Button className="w-fit">Kirim (demo)</Button>
        </div>
      </div>
    </div>
  )
}

