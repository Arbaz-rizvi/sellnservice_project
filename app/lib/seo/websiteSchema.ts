export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SellNService",
  url: "https://www.sellnservice.com",
  description:
    "Sell old phones, laptops, tablets & watches for instant cash with free home pickup across India.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://www.sellnservice.com/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
  publisher: {
    "@id": "https://www.sellnservice.com/#organization",
  },
};