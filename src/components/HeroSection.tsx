import Image from "next/image";
import { CAFE_CONFIG } from "@/config/cafe";
import { ClockIcon, ExternalLinkIcon, ShoppingBagIcon } from "@/components/Icons";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="border-b border-[#E7D8C5] bg-gradient-to-b from-[#F5ECE0] to-[#FBF7F1] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Kolom Teks */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DFCEBA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5C3A24] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#C67B43]" />
            <span>{CAFE_CONFIG.brand.demoLabel}</span>
            <span className="text-[#B89E86]">•</span>
            <span>{CAFE_CONFIG.brand.name}</span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#2C1E16] sm:text-4xl lg:text-[2.75rem]">
            {CAFE_CONFIG.brand.heroHeadline}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5A4436] sm:text-lg">
            {CAFE_CONFIG.brand.heroDescription}
          </p>

          {/* Jam Buka */}
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[#E7D8C5] bg-white px-4 py-2.5 text-sm font-medium text-[#3D2B20] shadow-xs">
            <ClockIcon className="h-5 w-5 shrink-0 text-[#8C522D]" />
            <div>
              <span className="font-semibold">Jam Buka: </span>
              <span>{CAFE_CONFIG.hours.summary}</span>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5C3A24] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#472C1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C522D]"
            >
              <ShoppingBagIcon className="h-5 w-5" />
              <span>Pesan sekarang</span>
            </a>

            <a
              href={CAFE_CONFIG.contact.gofoodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#00880F] bg-white px-5 py-3 text-base font-semibold text-[#00730C] transition-colors hover:bg-[#EFFAF0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00880F]"
            >
              <span>Pesan antar lewat GoFood</span>
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Kolom Foto Utama */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#DFCEBA] bg-[#EFE4D6] shadow-md">
            <Image
              src={CAFE_CONFIG.brand.heroImage}
              alt={CAFE_CONFIG.brand.heroImageAlt}
              width={1200}
              height={750}
              preload={true}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full object-cover"
            />
            <div className="border-t border-[#E7D8C5] bg-white/90 px-4 py-2.5 text-xs font-medium text-[#5A4436] backdrop-blur-sm sm:text-sm">
              {CAFE_CONFIG.brand.tagline}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
