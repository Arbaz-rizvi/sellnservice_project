import { areaServedCities } from "./areaServed";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SellNService",
  url: "https://www.sellnservice.com",
  logo: "https://www.sellnservice.com/logo.png",
  description:
    "SellNService offers an easy way to sell your old phones, laptops, and other gadgets for instant cash. Our price quotes are generated algorithmically and are among the most accurate in the industry. We offer free home pickup and on-spot payment across India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "DLF Prime Tower 115, 1st Floor, Okhla Phase 1",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110020",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9810314831",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      email: "support@sellnservice.com",
      contactType: "support",
    },
    {
      "@type": "ContactPoint",
      email: "enquiry@sellnservice.com",
      contactType: "sales",
    },
    {
      "@type": "ContactPoint",
      email: "feedback@sellnservice.com",
      contactType: "customer feedback",
    },
  ],
  areaServed: areaServedCities,
};