"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CAFE_CONFIG, type MenuCategoryId, type MenuItem } from "@/config/cafe";
import { formatRupiah } from "@/lib/format";
import { buildOrderWhatsappMessage, buildWhatsappUrl } from "@/lib/whatsapp";
import {
  ExternalLinkIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
  WhatsappIcon,
} from "@/components/Icons";

interface MenuOrderSectionProps {
  cart: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function MenuOrderSection({
  cart,
  onAddItem,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: MenuOrderSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "semua" | MenuCategoryId
  >("semua");
  const [customerName, setCustomerName] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");
  const [nameError, setNameError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  const visibleCategories =
    selectedCategory === "semua"
      ? CAFE_CONFIG.categories
      : CAFE_CONFIG.categories.filter((cat) => cat.id === selectedCategory);

  const cartLines = CAFE_CONFIG.menuItems
    .filter((item) => item.badge !== "Habis" && (cart[item.id] ?? 0) > 0)
    .map((item) => ({
      item,
      quantity: cart[item.id] ?? 0,
      subtotal: item.price * (cart[item.id] ?? 0),
    }));

  const totalItems = cartLines.reduce((sum, line) => sum + line.quantity, 0);
  const totalPrice = cartLines.reduce((sum, line) => sum + line.subtotal, 0);

  function handleSendOrder() {
    if (cartLines.length === 0) return;

    if (!customerName.trim()) {
      setNameError("Mohon isi nama pemesan terlebih dahulu.");
      nameInputRef.current?.focus();
      return;
    }

    setNameError("");
    const message = buildOrderWhatsappMessage({
      customerName,
      customerNotes,
      items: cartLines.map((line) => ({
        name: line.item.name,
        quantity: line.quantity,
        price: line.item.price,
      })),
      total: totalPrice,
    });

    const url = buildWhatsappUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="menu" className="border-b border-[#E7D8C5] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C522D]">
              Menu &amp; Pemesanan
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C1E16] sm:text-3xl">
              Pilihan Menu Harian
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#5A4436]">
              Pilih menu favorit Anda, atur jumlah di keranjang, lalu kirim
              pesanan langsung ke WhatsApp kasir kami.
            </p>
          </div>

          <a
            href={CAFE_CONFIG.contact.gofoodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#00880F] bg-white px-4 py-2.5 text-sm font-semibold text-[#00730C] transition-colors hover:bg-[#EFFAF0]"
          >
            <span>Pesan antar lewat GoFood</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Filter Kategori */}
        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "semua"}
            onClick={() => setSelectedCategory("semua")}
            className={`min-h-11 shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              selectedCategory === "semua"
                ? "bg-[#5C3A24] text-white shadow-xs"
                : "border border-[#DFCEBA] bg-white text-[#4A3528] hover:bg-[#EFE4D6]"
            }`}
          >
            Semua Menu
          </button>
          {CAFE_CONFIG.categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`min-h-11 shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCategory === category.id
                  ? "bg-[#5C3A24] text-white shadow-xs"
                  : "border border-[#DFCEBA] bg-white text-[#4A3528] hover:bg-[#EFE4D6]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grid Menu + Panel Keranjang */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Daftar Menu */}
          <div className="space-y-10 lg:col-span-8">
            {visibleCategories.map((category) => {
              const items = CAFE_CONFIG.menuItems.filter(
                (item) => item.category === category.id
              );

              return (
                <div key={category.id}>
                  <div className="mb-4 border-b border-[#E7D8C5] pb-2">
                    <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                      {category.label}
                    </h3>
                    <p className="text-sm text-[#6E5646]">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {items.map((item) => {
                      const isOutOfStock = item.badge === "Habis";
                      const qtyInCart = cart[item.id] ?? 0;

                      return (
                        <article
                          key={item.id}
                          className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-4 transition-shadow ${
                            isOutOfStock
                              ? "border-[#E5DDD4] opacity-80"
                              : "border-[#E7D8C5] shadow-xs hover:shadow-sm"
                          }`}
                        >
                          <div className="flex gap-3.5">
                            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F4ECE1]">
                              <Image
                                src={item.image}
                                alt={item.name}
                                width={240}
                                height={240}
                                sizes="96px"
                                className={`h-full w-full object-cover ${
                                  isOutOfStock ? "grayscale" : ""
                                }`}
                              />
                            </div>

                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex flex-wrap items-start justify-between gap-1.5">
                                <h4 className="text-base font-bold leading-snug text-[#2C1E16]">
                                  {item.name}
                                </h4>
                                {item.badge === "Favorit" && (
                                  <span className="inline-flex shrink-0 items-center rounded-full bg-[#FEF0D7] px-2.5 py-0.5 text-xs font-bold text-[#9A5212]">
                                    Favorit
                                  </span>
                                )}
                                {item.badge === "Habis" && (
                                  <span className="inline-flex shrink-0 items-center rounded-full bg-[#ECE7E1] px-2.5 py-0.5 text-xs font-bold text-[#66594F]">
                                    Habis
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 text-sm leading-relaxed text-[#5A4436]">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F3ECE2] pt-3">
                            <span className="text-base font-bold text-[#5C3A24]">
                              {formatRupiah(item.price)}
                            </span>

                            {isOutOfStock ? (
                              <button
                                type="button"
                                disabled
                                aria-disabled="true"
                                className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-xl bg-[#EFEAE4] px-4 py-2 text-sm font-semibold text-[#85786D]"
                              >
                                Stok Habis
                              </button>
                            ) : qtyInCart === 0 ? (
                              <button
                                type="button"
                                onClick={() => onAddItem(item)}
                                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#5C3A24] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#472C1B] active:scale-[0.98]"
                              >
                                <PlusIcon className="h-4 w-4" />
                                <span>Tambah</span>
                              </button>
                            ) : (
                              <div className="flex items-center gap-1.5 rounded-xl border border-[#DFCEBA] bg-[#FBF7F1] p-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  aria-label={`Kurangi jumlah ${item.name}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#2C1E16] shadow-2xs transition-colors hover:bg-[#EFE4D6]"
                                >
                                  <MinusIcon className="h-4 w-4" />
                                </button>
                                <span
                                  aria-label={`Jumlah ${item.name}: ${qtyInCart}`}
                                  className="min-w-7 text-center text-sm font-bold text-[#2C1E16]"
                                >
                                  {qtyInCart}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  aria-label={`Tambah jumlah ${item.name}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#5C3A24] text-white transition-colors hover:bg-[#472C1B]"
                                >
                                  <PlusIcon className="h-4 w-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Panel Keranjang & Kirim Pesanan */}
          <aside
            id="keranjang"
            aria-label="Keranjang pesanan"
            className="rounded-2xl border border-[#DFCEBA] bg-white p-5 shadow-sm lg:sticky lg:top-28 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[#EFE4D6] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE4D6] text-[#5C3A24]">
                  <ShoppingBagIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2C1E16]">
                    Keranjang Pesanan
                  </h3>
                  <p className="text-xs text-[#6E5646]">
                    {totalItems > 0
                      ? `${totalItems} item dipilih`
                      : "Belum ada item dipilih"}
                  </p>
                </div>
              </div>

              {totalItems > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#8C3D2B] transition-colors hover:bg-[#FCEEEB]"
                >
                  Kosongkan
                </button>
              )}
            </div>

            {/* Daftar Item di Keranjang */}
            {cartLines.length === 0 ? (
              <div className="my-6 rounded-xl border border-dashed border-[#DFCEBA] bg-[#FBF7F1] p-5 text-center">
                <p className="text-sm font-medium text-[#5A4436]">
                  Keranjang masih kosong.
                </p>
                <p className="mt-1 text-xs text-[#7A6150]">
                  Tekan tombol <strong>+ Tambah</strong> pada menu yang tersedia
                  untuk mulai memesan.
                </p>
              </div>
            ) : (
              <ul className="my-4 divide-y divide-[#F3ECE2]">
                {cartLines.map(({ item, quantity, subtotal }) => (
                  <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#2C1E16]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6E5646]">
                          {formatRupiah(item.price)} x {quantity}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-[#5C3A24]">
                        {formatRupiah(subtotal)}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Kurangi ${item.name} di keranjang`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFCEBA] bg-[#FBF7F1] text-[#2C1E16] hover:bg-[#EFE4D6]"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Tambah ${item.name} di keranjang`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFCEBA] bg-[#FBF7F1] text-[#2C1E16] hover:bg-[#EFE4D6]"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Hapus ${item.name} dari keranjang`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#8C3D2B] transition-colors hover:bg-[#FCEEEB]"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Total */}
            <div className="flex items-center justify-between border-t border-[#EFE4D6] py-3.5">
              <span className="text-sm font-semibold text-[#5A4436]">
                Total Pesanan
              </span>
              <span className="text-xl font-bold text-[#2C1E16]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            {/* Data Pemesan */}
            <div className="space-y-3 border-t border-[#EFE4D6] pt-4">
              <div>
                <label
                  htmlFor="order-customer-name"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Nama pemesan <span className="text-[#B5412C]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="order-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (nameError) setNameError("");
                  }}
                  placeholder="Contoh: Budi Santoso"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#998473] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
                {nameError && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B5412C]">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-customer-notes"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Catatan (opsional)
                </label>
                <textarea
                  id="order-customer-notes"
                  rows={2}
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Contoh: Gula sedikit, es dipisah, atau makan di meja 4"
                  className="mt-1.5 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#998473] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="button"
                disabled={cartLines.length === 0}
                onClick={handleSendOrder}
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                  cartLines.length === 0
                    ? "cursor-not-allowed bg-[#E7DED4] text-[#8B7D71]"
                    : "bg-[#1D7A46] text-white shadow-sm hover:bg-[#176338] active:scale-[0.99]"
                }`}
              >
                <WhatsappIcon className="h-5 w-5" />
                <span>Kirim pesanan</span>
              </button>

              {cartLines.length === 0 && (
                <p className="text-center text-xs text-[#7A6150]">
                  Keranjang kosong tidak dapat dikirim.
                </p>
              )}

              <div className="pt-1">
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
          </aside>
        </div>
      </div>

      {/* Bar Keranjang Mengambang di Layar HP */}
      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFCEBA] bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(44,30,22,0.12)] backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#6E5646]">
                {totalItems} item di keranjang
              </p>
              <p className="text-base font-bold text-[#2C1E16]">
                {formatRupiah(totalPrice)}
              </p>
            </div>
            <a
              href="#keranjang"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#5C3A24] px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#472C1B]"
            >
              <ShoppingBagIcon className="h-4 w-4" />
              <span>Lihat Keranjang</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
