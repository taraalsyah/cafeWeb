import type { Metadata, Viewport } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { CAFE_CONFIG } from "@/config/cafe";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#5C3A24",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(CAFE_CONFIG.brand.siteUrl),
  title: CAFE_CONFIG.seo.title,
  description: CAFE_CONFIG.seo.description,
  keywords: CAFE_CONFIG.seo.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: CAFE_CONFIG.brand.name,
    title: CAFE_CONFIG.seo.title,
    description: CAFE_CONFIG.seo.description,
    images: [
      {
        url: CAFE_CONFIG.brand.heroImage,
        width: 1200,
        height: 750,
        alt: CAFE_CONFIG.brand.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CAFE_CONFIG.seo.title,
    description: CAFE_CONFIG.seo.description,
    images: [CAFE_CONFIG.brand.heroImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF7F1] text-[#2C1E16]">
        {children}
      </body>
    </html>
  );
}
