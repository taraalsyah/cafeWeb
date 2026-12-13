"use client";

import { useState } from "react";
import type { MenuItem } from "@/config/cafe";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MenuOrderSection } from "@/components/MenuOrderSection";
import { ReservationSection } from "@/components/ReservationSection";
import { GallerySection } from "@/components/GallerySection";
import { LocationSection } from "@/components/LocationSection";

export function CafeExperience() {
  const [cart, setCart] = useState<Record<string, number>>({});

  const totalCartItems = Object.values(cart).reduce(
    (sum, qty) => sum + qty,
    0
  );

  function handleAddItem(item: MenuItem) {
    if (item.badge === "Habis") return;
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  }

  function handleUpdateQuantity(itemId: string, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  }

  function handleRemoveItem(itemId: string) {
    setCart((prev) => {
      const rest = { ...prev };
      delete rest[itemId];
      return rest;
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function handleCartClick() {
    const target = document.getElementById("keranjang");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar totalCartItems={totalCartItems} onCartClick={handleCartClick} />
      <main className="flex-1">
        <HeroSection />
        <MenuOrderSection
          cart={cart}
          onAddItem={handleAddItem}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
        <ReservationSection />
        <GallerySection />
        <LocationSection />
      </main>
    </div>
  );
}
