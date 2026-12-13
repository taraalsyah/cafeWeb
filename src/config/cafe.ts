export type MenuCategoryId =
  | "kopi"
  | "non-kopi"
  | "makanan-berat"
  | "camilan"
  | "paket-hemat";

export type MenuBadge = "Favorit" | "Habis";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: MenuBadge;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface FacilityItem {
  id: "wifi" | "outlet" | "parking" | "seating";
  title: string;
  description: string;
}

export interface OpeningHourRow {
  label: string;
  time: string;
}

export interface CafeConfig {
  brand: {
    name: string;
    demoLabel: string;
    demoBannerText: string;
    tagline: string;
    heroHeadline: string;
    heroDescription: string;
    heroImage: string;
    heroImageAlt: string;
    siteUrl: string;
  };
  hours: {
    summary: string;
    details: OpeningHourRow[];
    /** Format Schema.org openingHours, contoh: "Mo-Fr 08:00-22:00" */
    openingHoursSchema: string[];
  };
  contact: {
    /** Nomor WhatsApp format internasional tanpa tanda + atau spasi, contoh: 6281234567890 */
    whatsappNumber: string;
    whatsappDisplay: string;
    gofoodUrl: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  location: {
    addressLine: string;
    districtNote: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    latitude: number;
    longitude: number;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  reservation: {
    title: string;
    description: string;
    notesPlaceholder: string;
  };
  categories: MenuCategory[];
  menuItems: MenuItem[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    servesCuisine: string;
    priceRange: string;
  };
}

/**
 * ============================================================================
 * KONFIGURASI TUNGGAL WEBSITE CAFE (cafeweb.id)
 * ============================================================================
 * Ubah seluruh data di file ini untuk menyesuaikan website bagi klien UMKM
 * (nama usaha, menu, harga, jam buka, alamat, nomor WhatsApp, GoFood, dan IG).
 * Tidak memerlukan database.
 * ============================================================================
 */
export const CAFE_CONFIG: CafeConfig = {
  brand: {
    name: "cafeweb.id",
    demoLabel: "Website Demo",
    demoBannerText:
      "Website demo untuk pemilik cafe & restoran UMKM — seluruh data contoh dikelola dari satu file konfigurasi.",
    tagline: "Kopi hangat, sajian rumahan, dan ruang nyaman setiap hari.",
    heroHeadline: "Racikan Kopi Hangat & Sajian Nyaman Sepanjang Hari",
    heroDescription:
      "Nikmati kopi pilihan Nusantara, makanan rumahan yang mengenyangkan, serta suasana tenang dengan Wi-Fi cepat untuk bekerja maupun berkumpul.",
    heroImage: "/images/hero-cafe.png",
    heroImageAlt:
      "Interior kafe hangat dengan meja kayu, bar kopi, dan pencahayaan alami",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cafeweb.id",
  },

  hours: {
    summary: "Setiap hari, 08.00 – 22.00 WIB",
    details: [
      { label: "Senin – Jumat", time: "08.00 – 22.00 WIB" },
      { label: "Sabtu – Minggu", time: "08.00 – 23.00 WIB" },
    ],
    openingHoursSchema: ["Mo-Fr 08:00-22:00", "Sa-Su 08:00-23:00"],
  },

  contact: {
    whatsappNumber: "6281234567890",
    whatsappDisplay: "+62 812-3456-7890",
    gofoodUrl: "https://gofood.co.id",
    instagramHandle: "@cafeweb.id",
    instagramUrl: "https://instagram.com/cafeweb.id",
  },

  location: {
    addressLine: "Jl. Kemang Selatan Raya No. 88, Cilandak, Jakarta Selatan",
    districtNote: "Contoh lokasi demo (dekat area perkantoran & pemukiman)",
    city: "Jakarta Selatan",
    region: "DKI Jakarta",
    postalCode: "12730",
    country: "ID",
    latitude: -6.2654,
    longitude: 106.8145,
    googleMapsUrl: "https://maps.google.com/?q=-6.2654,106.8145",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=-6.2654,106.8145&z=15&output=embed",
  },

  reservation: {
    title: "Reservasi Meja & Acara Kecil",
    description:
      "Ingin memastikan meja tersedia untuk kerja kelompok, rapat santai, atau kumpul keluarga? Isi formulir di bawah dan kirim langsung lewat WhatsApp.",
    notesPlaceholder:
      "Contoh: Area indoor dekat colokan, tidak merokok, atau ada acara ulang tahun kecil.",
  },

  categories: [
    {
      id: "kopi",
      label: "Kopi",
      description: "Seduhan espresso & kopi susu pilihan harian",
    },
    {
      id: "non-kopi",
      label: "Non-kopi",
      description: "Minuman segar dan hangat tanpa kafein kopi",
    },
    {
      id: "makanan-berat",
      label: "Makanan berat",
      description: "Menu mengenyangkan untuk makan siang hingga malam",
    },
    {
      id: "camilan",
      label: "Camilan",
      description: "Teman ngopi yang pas untuk dinikmati sendiri atau berdua",
    },
    {
      id: "paket-hemat",
      label: "Paket hemat",
      description: "Kombinasi minuman dan makanan dengan harga lebih ramah",
    },
  ],

  menuItems: [
    {
      id: "kopi-susu-aren",
      category: "kopi",
      name: "Es Kopi Susu Gula Aren",
      description:
        "Espresso house blend dipadu susu segar dan gula aren organik yang lembut.",
      price: 24000,
      image: "/images/menu/kopi-susu.png",
      badge: "Favorit",
    },
    {
      id: "americano-klasik",
      category: "kopi",
      name: "Americano Klasik",
      description:
        "Double shot espresso dengan air dingin atau panas, ringan dan aromatik.",
      price: 20000,
      image: "/images/menu/americano.png",
    },
    {
      id: "caramel-latte",
      category: "kopi",
      name: "Caramel Latte",
      description:
        "Espresso lembut dengan susu steamed dan saus karamel racikan sendiri.",
      price: 28000,
      image: "/images/menu/kopi-susu.png",
    },
    {
      id: "matcha-latte",
      category: "non-kopi",
      name: "Iced Matcha Latte",
      description:
        "Bubuk matcha hijau pilihan berpadu susu creamy dengan rasa seimbang.",
      price: 28000,
      image: "/images/menu/matcha-latte.png",
      badge: "Favorit",
    },
    {
      id: "cokelat-klasik",
      category: "non-kopi",
      name: "Cokelat Klasik Hangat",
      description:
        "Minuman cokelat pekat yang hangat dan menenangkan dengan taburan kakao.",
      price: 25000,
      image: "/images/menu/cokelat-klasik.png",
    },
    {
      id: "lychee-tea",
      category: "non-kopi",
      name: "Iced Lychee Tea",
      description:
        "Teh melati dingin yang menyegarkan dengan buah leci utuh dan daun mint.",
      price: 22000,
      image: "/images/menu/lychee-tea.png",
      badge: "Habis",
    },
    {
      id: "ayam-sambal-matah",
      category: "makanan-berat",
      name: "Nasi Ayam Sambal Matah",
      description:
        "Nasi hangat dengan ayam krispi, sambal matah segar khas Bali, dan telur mata sapi.",
      price: 36000,
      image: "/images/menu/ayam-sambal-matah.png",
      badge: "Favorit",
    },
    {
      id: "nasi-goreng-kampung",
      category: "makanan-berat",
      name: "Nasi Goreng Kampung",
      description:
        "Nasi goreng bumbu rempah rumahan lengkap dengan telur, acar, dan kerupuk.",
      price: 34000,
      image: "/images/menu/nasi-goreng.png",
    },
    {
      id: "butter-croissant",
      category: "camilan",
      name: "Butter Croissant",
      description:
        "Pastry renyah berlapis dengan aroma mentega hangat, dipanggang setiap pagi.",
      price: 22000,
      image: "/images/menu/croissant.png",
      badge: "Habis",
    },
    {
      id: "snack-platter",
      category: "camilan",
      name: "Snack Platter Berdua",
      description:
        "Kentang goreng renyah dan potongan ayam gurih dengan dua pilihan saus cocol.",
      price: 32000,
      image: "/images/menu/snack-platter.png",
      badge: "Favorit",
    },
    {
      id: "paket-ngopi-santai",
      category: "paket-hemat",
      name: "Paket Ngopi Santai",
      description:
        "1 Es Kopi Susu Gula Aren + 1 Butter Croissant hangat untuk teman bekerja.",
      price: 40000,
      image: "/images/menu/paket-hemat.png",
      badge: "Favorit",
    },
    {
      id: "paket-makan-siang",
      category: "paket-hemat",
      name: "Paket Makan Siang Hemat",
      description:
        "1 Nasi Ayam Sambal Matah + 1 Americano Klasik atau Es Teh manis.",
      price: 49000,
      image: "/images/menu/ayam-sambal-matah.png",
    },
  ],

  facilities: [
    {
      id: "wifi",
      title: "Wi-Fi Cepat & Stabil",
      description:
        "Koneksi fiber untuk kerja remote, tugas kuliah, maupun meeting online.",
    },
    {
      id: "outlet",
      title: "Colokan di Setiap Meja",
      description:
        "Stopkontak mudah dijangkau di area sofa maupun meja kerja panjang.",
    },
    {
      id: "parking",
      title: "Parkir Mudah & Aman",
      description:
        "Tersedia area parkir motor dan mobil tepat di depan area kafe.",
    },
    {
      id: "seating",
      title: "Area Indoor & Outdoor",
      description:
        "Pilih ruang ber-AC yang tenang atau teras teduh untuk bersantai.",
    },
  ],

  gallery: [
    {
      id: "indoor-workspace",
      title: "Ruang Indoor Nyaman",
      caption: "Meja kayu lega lengkap dengan colokan dan pencahayaan hangat.",
      image: "/images/galeri-indoor.png",
    },
    {
      id: "coffee-bar",
      title: "Bar Kopi Terbuka",
      caption: "Setiap cangkir diseduh segar saat pesanan masuk.",
      image: "/images/galeri-bar.png",
    },
    {
      id: "outdoor-patio",
      title: "Teras Teduh & Area Parkir",
      caption: "Area santai dengan tanaman hijau dan akses parkir yang rapi.",
      image: "/images/galeri-outdoor.png",
    },
    {
      id: "afternoon-vibe",
      title: "Suasana Sore Hari",
      caption: "Cahaya alami yang menenangkan untuk rehat sejenak.",
      image: "/images/hero-cafe.png",
    },
  ],

  seo: {
    title: "cafeweb.id — Website Demo Kafe & Restoran UMKM",
    description:
      "Contoh website kafe cafeweb.id untuk pemilik UMKM. Dilengkapi katalog menu, pemesanan langsung ke WhatsApp, tombol GoFood, reservasi meja, galeri, dan peta lokasi.",
    keywords: [
      "cafeweb.id",
      "website cafe",
      "website restoran umkm",
      "menu cafe whatsapp",
      "demo website kafe",
    ],
    servesCuisine: "Kopi, Minuman Segar, Makanan Indonesia, Camilan",
    priceRange: "Rp20.000 - Rp49.000",
  },
};
