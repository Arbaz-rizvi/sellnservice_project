import { areaServedCities } from "./areaServed";

export const generateRepairSchema = ({
  category,
  categoryUrl,
}: {
  category: string;
  categoryUrl: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Device Repair Service",
  name: `${category} Repair Service`,
  description: `Professional ${category} repair at your doorstep. Screen, battery, water damage repair with warranty.`,
  provider: {
    "@type": "Organization",
    name: "SellNService",
    url: "https://www.sellnservice.com",
  },
  areaServed: areaServedCities,
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `https://www.sellnservice.com/${categoryUrl}`,
    servicePhone: {
      "@type": "ContactPoint",
      telephone: "+91-9810314831",
    },
  },
  offers: {
    "@type": "Offer",
    price: "0", // ⚠️ ideally dynamic later
    priceCurrency: "INR",
    description: `${category} repair service`,
    availability: "https://schema.org/InStock",
  },
});