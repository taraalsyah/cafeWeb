import Image from "next/image";
import { CAFE_CONFIG, type FacilityItem } from "@/config/cafe";
import {
  ArmchairIcon,
  ParkingIcon,
  PlugIcon,
  WifiIcon,
} from "@/components/Icons";

function FacilityIcon({ id }: { id: FacilityItem["id"] }) {
  switch (id) {
    case "wifi":
      return <WifiIcon className="h-6 w-6" />;
    case "outlet":
      return <PlugIcon className="h-6 w-6" />;
    case "parking":
      return <ParkingIcon className="h-6 w-6" />;
    case "seating":
      return <ArmchairIcon className="h-6 w-6" />;
  }
}

export function GallerySection() {
  return (
    <section
      id="galeri"
      className="border-b border-[#E7D8C5] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8C522D]">
            Galeri &amp; Fasilitas
          </span>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C1E16] sm:text-3xl">
            Suasana Nyaman untuk Ngopi &amp; Bekerja
          </h2>
          <p className="mt-2 text-base text-[#5A4436]">
            Gambaran ruang dan fasilitas pendukung yang tersedia untuk tamu
            harian maupun acara kecil.
          </p>
        </div>

        {/* Kartu Fasilitas */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAFE_CONFIG.facilities.map((facility) => (
            <div
              key={facility.id}
              className="rounded-2xl border border-[#E7D8C5] bg-[#FBF7F1] p-5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFE4D6] text-[#5C3A24]">
                <FacilityIcon id={facility.id} />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#2C1E16]">
                {facility.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A4436]">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        {/* Grid Foto Galeri */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {CAFE_CONFIG.gallery.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-[#E7D8C5] bg-[#FBF7F1] shadow-xs"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE4D6]">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  width={900}
                  height={675}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="p-4">
                <h3 className="text-base font-bold text-[#2C1E16]">
                  {photo.title}
                </h3>
                <p className="mt-1 text-sm text-[#5A4436]">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
