import { ProductDetailsResponse } from "@/app/states/productState";

const baseUrl = "https://www.sellnservice.com";

export const generateProductSchema = (
    pageData: ProductDetailsResponse
) => {
    const product = pageData.product;

    // variants price range
    const prices = product.variants.map(
        (variant) => variant.market_retail_price
    );

    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    // midpoint price
    const estimatedPrice = Math.round(
        (minPrice + maxPrice) / 2
    );

    return {
        "@context": "https://schema.org",
        "@type": "Product",

        name: product.name,

        image: [
            `${baseUrl}${product.image}`,
        ],

        description: `Sell your ${product.name} for instant cash. Get best price with free home pickup across India.`,

        brand: {
            "@type": "Brand",
            name: product.brand_title,
            url: `${baseUrl}/${product.cat_slug}/${product.brand_slug}`,
        },

        manufacturer: {
            "@type": "Organization",
            name: product.brand_title,
        },

        category: product.cat_title,

        offers: {
            "@type": "Offer",

            url: `${baseUrl}/${product.cat_slug}/${product.slug}`,

            priceCurrency: "INR",

            price: estimatedPrice,

            availability: "https://schema.org/InStock",

            seller: {
                "@type": "Organization",
                name: "SellNService",
                url: baseUrl,
            },

            priceSpecification: {
                "@type": "PriceSpecification",

                priceCurrency: "INR",

                minPrice,

                maxPrice,

                description:
                    "Price varies based on device condition, storage, and accessories",
            },
        },

        additionalProperty: [
            {
                "@type": "PropertyValue",
                name: "Storage Options",

                value: product.variants
                    .map((variant) => variant.variant)
                    .join(", "),
            },
            {
                "@type": "PropertyValue",
                name: "Condition",

                value: "Used, Good, Excellent",
            },
        ],
    };
};