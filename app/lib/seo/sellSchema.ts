import { Brand } from "@/app/states/brandState";
import { areaServedCities } from "./areaServed";

export const generateSellSchema = ({
  category,
  categoryUrl,
  brands = [],
}: {
  category: string;
  categoryUrl: string;
  brands?: Brand[];
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Device Buyback Service",
  name: `Sell ${category} for Instant Cash`,
  description: `Sell your old ${category} for instant cash with free home pickup and on-spot payment.`,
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
      contactType: "customer service",
    },
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "Free pickup service",
    availability: "https://schema.org/InStock",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${category} Brands We Accept`,
    itemListElement: brands.map((brand: Brand) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name:
          brand.title ||
          brand.slug
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c: string) => c.toUpperCase()),
      },
    })),
  },
});