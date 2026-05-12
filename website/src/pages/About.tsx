export function About() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-velaril-gray-100 bg-white p-8">
        <h1 className="text-2xl font-semibold tracking-tight">About Velaril</h1>
        <p className="mt-3 text-sm leading-relaxed text-velaril-gray-600">
          Velaril adalah brand fashion dengan fokus pada desain <span className="font-semibold">simple</span>,{' '}
          <span className="font-semibold">elegan</span>, dan <span className="font-semibold">clean aesthetic</span>.
       </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
          <h2 className="text-lg font-semibold">Visi</h2>
          <p className="mt-2 text-sm text-velaril-gray-600">
            Membuat fashion yang effortless—mudah dipakai, mudah dipadukan, dan tetap terlihat premium.
          </p>
        </div>
        <div className="rounded-3xl border border-velaril-gray-100 bg-white p-6">
          <h2 className="text-lg font-semibold">Prinsip desain</h2>
          <ul className="mt-2 space-y-2 text-sm text-velaril-gray-600">
            <li>• Warna dominan putih, hitam, abu-abu</li>
            <li>• Tipografi sans-serif modern</li>

          </ul>
        </div>
      </div>
    </div>
  )
}

