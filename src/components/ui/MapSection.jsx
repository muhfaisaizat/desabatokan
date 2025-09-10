// MapSection.jsx


const MAP_LAT = -7.9844648;
const MAP_LNG = 111.9224099;
const GOOGLE_MAPS_SHORTLINK = "https://maps.app.goo.gl/piCEVTe6UuAtW2nD9";

export default function MapSection() {
  const embedSrc = `https://www.google.com/maps?q=${MAP_LAT},${MAP_LNG}&z=15&output=embed`;

  return (
    <section id="lokasi" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 text-center">
          Lokasi Desa Batokan
        </h2>
        <p className="text-center text-gray-600 mb-6 max-w-2xl mx-auto">
          Berikut peta lokasi Kantor Kepala Desa Batokan — buka peta untuk arah
          dan navigasi lebih lengkap.
        </p>

        <div className="w-full rounded-lg overflow-hidden shadow-lg">
          {/* Responsive container keeps aspect ratio */}
          <div className="relative" style={{ paddingTop: "56.25%" }}>
            <iframe
              title="Peta Desa Batokan"
              src={embedSrc}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-3">
          <a
            href={GOOGLE_MAPS_SHORTLINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 focus:outline-none"
          >
            Buka di Google Maps
          </a>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_LAT},${MAP_LNG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-md shadow hover:bg-gray-200 focus:outline-none"
          >
            Dapatkan Rute
          </a>
        </div>
      </div>
    </section>
  );
}
