/**
 * Format angka menjadi mata uang Rupiah Indonesia, contoh: Rp 24.000
 */
export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp ${formatted}`;
}
