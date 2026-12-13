import { CAFE_CONFIG } from "@/config/cafe";
import { formatRupiah } from "@/lib/format";

export interface CartOrderLine {
  name: string;
  quantity: number;
  price: number;
}

export interface OrderWhatsappPayload {
  customerName: string;
  customerNotes?: string;
  items: CartOrderLine[];
  total: number;
}

export interface ReservationWhatsappPayload {
  name: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
}

/**
 * Membangun URL WhatsApp (wa.me) dengan pesan yang sudah di-encode.
 */
export function buildWhatsappUrl(message: string): string {
  const cleanPhone = CAFE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Format tanggal YYYY-MM-DD menjadi format Indonesia yang mudah dibaca.
 */
function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

/**
 * Membangun teks pesanan keranjang untuk dikirim ke WhatsApp.
 */
export function buildOrderWhatsappMessage(
  payload: OrderWhatsappPayload
): string {
  const lines = payload.items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x${item.quantity} = ${formatRupiah(
        item.price * item.quantity
      )}`
  );

  const notesText = payload.customerNotes?.trim()
    ? payload.customerNotes.trim()
    : "-";

  return [
    `Halo ${CAFE_CONFIG.brand.name} (Website Demo), saya ingin pesan:`,
    "",
    ...lines,
    "",
    `Total: *${formatRupiah(payload.total)}*`,
    `Nama pemesan: ${payload.customerName.trim()}`,
    `Catatan: ${notesText}`,
    "",
    "Terima kasih!",
  ].join("\n");
}

/**
 * Membangun teks reservasi meja / acara untuk dikirim ke WhatsApp.
 */
export function buildReservationWhatsappMessage(
  payload: ReservationWhatsappPayload
): string {
  const notesText = payload.notes?.trim() ? payload.notes.trim() : "-";

  return [
    `Halo ${CAFE_CONFIG.brand.name} (Website Demo), saya ingin reservasi meja:`,
    "",
    `Nama: ${payload.name.trim()}`,
    `Tanggal: ${formatTanggalIndonesia(payload.date)}`,
    `Jam: ${payload.time} WIB`,
    `Jumlah orang: ${payload.guests} orang`,
    `Catatan: ${notesText}`,
    "",
    "Mohon konfirmasi ketersediaan tempatnya. Terima kasih!",
  ].join("\n");
}
