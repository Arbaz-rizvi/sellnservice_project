import { areaServedCities } from "./areaServed";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SellNService",
  image: "https://www.sellnservice.com/logo.png",
  "@id": "https://www.sellnservice.com",
  url: "https://www.sellnservice.com",
  telephone: "+91-9810314831",
  email: "support@sellnservice.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "DLF Prime Tower 115, 1st Floor, Okhla Phase 1",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110020",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "28.5355",
    longitude: "77.2639",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "16:00",
    },
  ],
  priceRange: "$$",
  areaServed: areaServedCities,
};