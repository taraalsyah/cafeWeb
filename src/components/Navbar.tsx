"use client";

import { useState } from "react";
import { CAFE_CONFIG } from "@/config/cafe";
import {
  CloseIcon,
  CoffeeIcon,
  MenuHamburgerIcon,
  ShoppingBagIcon,
} from "@/components/Icons";

interface NavbarProps {
  totalCartItems: number;
  onCartClick: () => void;
}

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#menu", label: "Menu" },
  { href: "#reservasi", label: "Reservasi" },
  { href: "#galeri", label: "Galeri" },
  { href: "#lokasi", label: "Lokasi" },
];

export function Navbar({ totalCartItems, onCartClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7D8C5] bg-[#FBF7F1]/95 backdrop-blur-md">
      {/* Penanda Website Demo */}
      <div className="bg-[#5C3A24] px-4 py-1.5 text-center text-xs font-medium text-[#FDF7EE]">
        <span className="mr-2 inline-block rounded-full bg-[#C67B43] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
          {CAFE_CONFIG.brand.demoLabel}
        </span>
        <span>{CAFE_CONFIG.brand.demoBannerText}</span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#beranda"
          className="flex items-center gap-2.5 rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C522D]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5C3A24] text-[#FDF7EE] shadow-sm">
            <CoffeeIcon className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-[#2C1E16]">
              {CAFE_CONFIG.brand.name}
            </span>
            <span className="block text-[11px] font-medium text-[#7A6150]">
              {CAFE_CONFIG.brand.demoLabel} • Kafe &amp; Resto
            </span>
          </div>
        </a>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#4A3528] transition-colors hover:bg-[#EFE4D6] hover:text-[#2C1E16]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Tombol Keranjang & Menu Mobile */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCartClick}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#EFE4D6] px-3.5 py-2 text-sm font-semibold text-[#2C1E16] transition-colors hover:bg-[#E4D3BE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C522D]"
            aria-label={`Buka keranjang pesanan, ${totalCartItems} item`}
          >
            <ShoppingBagIcon className="h-5 w-5 text-[#5C3A24]" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                totalCartItems > 0
                  ? "bg-[#8C522D] text-white"
                  : "bg-[#DFCEBA] text-[#5C3A24]"
              }`}
            >
              {totalCartItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFCEBA] bg-white text-[#2C1E16] transition-colors hover:bg-[#F5ECE0] md:hidden"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuHamburgerIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Navigasi Mobile */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="border-t border-[#E7D8C5] bg-[#FBF7F1] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-xl border border-[#E7D8C5] bg-white px-3 py-2 text-sm font-semibold text-[#2C1E16] active:bg-[#EFE4D6]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
