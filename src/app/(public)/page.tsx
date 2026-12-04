import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col h-full">
      <section className="bg-gray-900 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">BagusMusik</h1>
        <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
          Servis dan reparasi alat musik profesional. Gitar, bass, keyboard, drum, mikrofon, dan lebih.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/booking" className="px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400">
            Booking Servis
          </Link>
          <Link href="/cek-status" className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800">
            Cek Status Servis
          </Link>
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <h2 className="text-2xl font-bold mb-8 text-center">Layanan Servis</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[ "Gitar", "Bass", "Keyboard", "Drum", "Mikrofon", "Ampli" ].map((s) => (
            <div key={s} className="border rounded-xl p-6 text-center hover:shadow-md transition">
              <span className="text-yellow-500 font-bold text-xl">♪</span>
              <h3 className="mt-2 font-semibold">{s}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold mb-6">Kontak Kami</h2>
        <p className="mb-4">Desa Tambakroto, Kec. Kajen, Kab. Pekalongan</p>
        <a href="https://wa.me/6285888058820" className="inline-flex items-center gap-2 bg-yellow-500 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-400" target="_blank" rel="noopener">
          Hubungi via WhatsApp
        </a>
      </section>
    </div>
  );
}
