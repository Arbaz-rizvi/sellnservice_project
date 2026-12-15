type BrandSchemaProps = {
  brandName: string;
  brandSlug: string;
  categorySlug: string;
  categoryName: string;
};

export const generateBrandSchema = ({
  brandName,
  brandSlug,
  categorySlug,
  categoryName,
}: BrandSchemaProps) => ({
  "@context": "https://schema.org",
  "@type": "Brand",
  name: brandName,
  url: `https://www.sellnservice.com/${categorySlug}/${brandSlug}`,
  logo: `https://www.sellnservice.com/brands/${brandSlug}-logo.png`,
  description: `Sell your ${brandName} ${categoryName} for instant cash. Best prices for all ${brandName} models with free home pickup.`,
  manufacturer: {
    "@type": "Organization",
    name: brandName,
  },
  slogan: `Best prices for ${brandName} devices`,
  areaServed: {
    "@type": "Country",
    name: "India",
  },
});