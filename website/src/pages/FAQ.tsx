const faqs = [
  {
    q: 'Bagaimana cara memilih size yang tepat?',
    a: 'Di halaman detail produk kamu bisa pilih size (S, M, L, XL). Untuk produksi, kita bisa tambahkan size chart per produk.',
  },
  {
    q: 'Metode pembayaran apa saja yang tersedia?',
    a: 'Demo ini meniru flow marketplace: transfer bank (BCA/BNI/Mandiri) dan e-wallet (OVO/GoPay/ShopeePay).',
  },
  {
    q: 'Apakah website ini mobile friendly?',
    a: 'Ya, layout dibuat mobile-first: navigasi bawah, kartu produk responsif, dan checkout ringkas.',
  },
  {
    q: 'Apakah ada fitur wishlist & add to cart?',
    a: 'Ada. Wishlist dan cart tersimpan di localStorage (demo). Untuk produksi, bisa disinkronkan dengan akun.',
  },
]

export function FAQ() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="rounded-3xl border border-velaril-gray-100 bg-white p-8">
        <h1 className="text-2xl font-semibold tracking-tight">FAQ</h1>
        <p className="mt-2 text-sm text-velaril-gray-600">Pertanyaan yang paling sering ditanyakan.</p>
      </div>

      {faqs.map((f) => (
        <div key={f.q} className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
          <h2 className="text-lg font-semibold">{f.q}</h2>
          <p className="mt-2 text-sm leading-relaxed text-velaril-gray-600">{f.a}</p>
        </div>
      ))}
    </div>
  )
}

