import { CAFE_CONFIG } from "@/config/cafe";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import {
  ClockIcon,
  ExternalLinkIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsappIcon,
} from "@/components/Icons";

export function LocationSection() {
  const directWhatsappUrl = buildWhatsappUrl(
    `Halo ${CAFE_CONFIG.brand.name} (Website Demo), saya ingin bertanya seputar menu atau tempat.`
  );

  return (
    <>
      <section id="lokasi" className="bg-[#FBF7F1] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C522D]">
              Lokasi &amp; Kontak
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C1E16] sm:text-3xl">
              Kunjungi atau Hubungi Kami
            </h2>
            <p className="mt-2 text-base text-[#5A4436]">
              Seluruh alamat, tautan peta, WhatsApp, GoFood, dan Instagram di
              bawah ini adalah contoh data demo yang dapat langsung disesuaikan.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Informasi Alamat & Kontak */}
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E7D8C5] bg-white p-6 shadow-xs lg:col-span-5">
              <div className="space-y-5">
                <div className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE4D6] text-[#5C3A24]">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-[#7A6150]">
                      Alamat
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#2C1E16]">
                      {CAFE_CONFIG.location.addressLine}
                    </p>
                    <p className="mt-1 text-xs text-[#7A6150]">
                      {CAFE_CONFIG.location.districtNote}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE4D6] text-[#5C3A24]">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <div className="w-full">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-[#7A6150]">
                      Jam Buka
                    </h3>
                    <ul className="mt-1 space-y-1 text-sm text-[#2C1E16]">
                      {CAFE_CONFIG.hours.details.map((row) => (
                        <li
                          key={row.label}
                          className="flex justify-between gap-3"
                        >
                          <span className="text-[#5A4436]">{row.label}</span>
                          <span className="font-semibold">{row.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tombol Kontak & Maps */}
              <div className="space-y-2.5 border-t border-[#EFE4D6] pt-5">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1D7A46] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#176338]"
                >
                  <WhatsappIcon className="h-5 w-5" />
                  <span>WhatsApp ({CAFE_CONFIG.contact.whatsappDisplay})</span>
                </a>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={CAFE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#DFCEBA] bg-[#FBF7F1] px-4 py-2.5 text-sm font-semibold text-[#2C1E16] transition-colors hover:bg-[#EFE4D6]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#8C522D]" />
                    <span>{CAFE_CONFIG.contact.instagramHandle}</span>
                  </a>

                  <a
                    href={CAFE_CONFIG.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#DFCEBA] bg-[#FBF7F1] px-4 py-2.5 text-sm font-semibold text-[#2C1E16] transition-colors hover:bg-[#EFE4D6]"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLinkIcon className="h-4 w-4 text-[#8C522D]" />
                  </a>
                </div>

                <a
                  href={CAFE_CONFIG.contact.gofoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#00880F] bg-[#F4FBF4] px-4 py-2.5 text-sm font-semibold text-[#00730C] transition-colors hover:bg-[#E7F7E8]"
                >
                  <span>Pesan antar lewat GoFood</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Peta Google Maps */}
            <div className="overflow-hidden rounded-2xl border border-[#E7D8C5] bg-white shadow-xs lg:col-span-7">
              <iframe
                title={`Peta lokasi ${CAFE_CONFIG.brand.name}`}
                src={CAFE_CONFIG.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7D8C5] bg-[#2C1E16] pb-24 pt-8 text-[#E8DDD0] lg:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-serif text-lg font-bold text-white">
              {CAFE_CONFIG.brand.name}
            </p>
            <p className="mt-1 text-xs text-[#CBBAA8]">
              {CAFE_CONFIG.brand.demoLabel} — Seluruh nama menu, harga, alamat,
              dan kontak merupakan data contoh untuk pemilik cafe &amp; restoran
              UMKM.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#F4E9DA]">
            <a href="#beranda" className="hover:underline">
              Beranda
            </a>
            <a href="#menu" className="hover:underline">
              Menu
            </a>
            <a href="#reservasi" className="hover:underline">
              Reservasi
            </a>
            <a href="#galeri" className="hover:underline">
              Galeri
            </a>
            <a href="#lokasi" className="hover:underline">
              Lokasi
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
