import { CAFE_CONFIG } from "@/config/cafe";
import { CafeExperience } from "@/components/CafeExperience";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `${CAFE_CONFIG.brand.name} (${CAFE_CONFIG.brand.demoLabel})`,
    description: CAFE_CONFIG.seo.description,
    url: CAFE_CONFIG.brand.siteUrl,
    image: `${CAFE_CONFIG.brand.siteUrl}${CAFE_CONFIG.brand.heroImage}`,
    telephone: `+${CAFE_CONFIG.contact.whatsappNumber}`,
    servesCuisine: CAFE_CONFIG.seo.servesCuisine,
    priceRange: CAFE_CONFIG.seo.priceRange,
    acceptsReservations: true,
    openingHours: CAFE_CONFIG.hours.openingHoursSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: CAFE_CONFIG.location.addressLine,
      addressLocality: CAFE_CONFIG.location.city,
      addressRegion: CAFE_CONFIG.location.region,
      postalCode: CAFE_CONFIG.location.postalCode,
      addressCountry: CAFE_CONFIG.location.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CAFE_CONFIG.location.latitude,
      longitude: CAFE_CONFIG.location.longitude,
    },
    sameAs: [CAFE_CONFIG.contact.instagramUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CafeExperience />
    </>
  );
}
