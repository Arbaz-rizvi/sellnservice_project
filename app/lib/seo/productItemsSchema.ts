import { Product } from "@/app/states/productState";

type BrandSchemaParams = {
  brandTitle: string;
  products: Product[];
};

export const generateBrandProductListSchema = ({
  brandTitle,
  products,
}: BrandSchemaParams) => {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${brandTitle} Models Available`,
    description: `List of ${brandTitle} models available for sale on SellNService`,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        image: product.image,
        url: `https://www.sellnservice.com/product/${product.slug}`,
        brand: {
          "@type": "Brand",
          name: brandTitle,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.highest_price,
          availability: "https://schema.org/InStock",
        },
      },
    })),
    numberOfItems: products.length,
  };
};