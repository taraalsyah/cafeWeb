"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CAFE_CONFIG } from "@/config/cafe";
import {
  buildReservationWhatsappMessage,
  buildWhatsappUrl,
} from "@/lib/whatsapp";
import { CalendarIcon, WhatsappIcon } from "@/components/Icons";

export function ReservationSection() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("15:00");
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dateInputRef.current) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInputRef.current.min = `${yyyy}-${mm}-${dd}`;
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setErrorMessage("Mohon isi nama Anda terlebih dahulu.");
      return;
    }
    if (!date) {
      setErrorMessage("Mohon pilih tanggal reservasi.");
      return;
    }
    if (!time) {
      setErrorMessage("Mohon pilih jam kedatangan.");
      return;
    }
    if (!Number.isFinite(guests) || guests < 1) {
      setErrorMessage("Jumlah orang minimal 1 orang.");
      return;
    }

    setErrorMessage("");
    const message = buildReservationWhatsappMessage({
      name,
      date,
      time,
      guests,
      notes,
    });
    const url = buildWhatsappUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="reservasi"
      className="border-b border-[#E7D8C5] bg-[#F5ECE0]/70 py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Penjelasan */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DFCEBA] bg-white px-3 py-1 text-xs font-semibold text-[#8C522D]">
            <CalendarIcon className="h-4 w-4" />
            <span>Reservasi &amp; Acara</span>
          </div>

          <h2 className="mt-3 font-serif text-2xl font-bold text-[#2C1E16] sm:text-3xl">
            {CAFE_CONFIG.reservation.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#5A4436]">
            {CAFE_CONFIG.reservation.description}
          </p>

          <div className="mt-6 rounded-2xl border border-[#E7D8C5] bg-white p-4 text-sm text-[#5A4436]">
            <p className="font-bold text-[#2C1E16]">Info Jam Layanan</p>
            <ul className="mt-2 space-y-1">
              {CAFE_CONFIG.hours.details.map((row) => (
                <li key={row.label} className="flex justify-between gap-2">
                  <span>{row.label}</span>
                  <span className="font-semibold text-[#2C1E16]">
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form Reservasi */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#DFCEBA] bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="res-name"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Nama lengkap / penyelenggara{" "}
                  <span className="text-[#B5412C]">*</span>
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Rina Wijaya"
                  required
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#998473] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-date"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Tanggal <span className="text-[#B5412C]">*</span>
                </label>
                <input
                  ref={dateInputRef}
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-time"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Jam kedatangan <span className="text-[#B5412C]">*</span>
                </label>
                <input
                  id="res-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-guests"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Jumlah orang <span className="text-[#B5412C]">*</span>
                </label>
                <input
                  id="res-guests"
                  type="number"
                  min={1}
                  max={100}
                  value={guests}
                  onChange={(e) =>
                    setGuests(Math.max(1, Number(e.target.value) || 1))
                  }
                  required
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="res-notes"
                  className="block text-sm font-semibold text-[#2C1E16]"
                >
                  Catatan tambahan (opsional)
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={CAFE_CONFIG.reservation.notesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#D8C5B0] bg-[#FBF7F1] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#998473] focus:border-[#8C522D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="mt-3 rounded-xl bg-[#FCEEEB] px-3.5 py-2 text-sm font-medium text-[#B5412C]"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1D7A46] px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#176338] active:scale-[0.99]"
            >
              <WhatsappIcon className="h-5 w-5" />
              <span>Kirim Reservasi lewat WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
