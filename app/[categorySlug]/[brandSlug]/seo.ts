import { generateBrandSchema } from "@/app/lib/seo/brandSchema";
import { generateBreadcrumbSchema } from "@/app/lib/seo/breadcrumbSchema";
import { generateBrandProductListSchema } from "@/app/lib/seo/productItemsSchema";
import { generateProductSchema } from "@/app/lib/seo/productSchema";
import { ProductPageData } from "@/app/states/productState";



const baseUrl = "https://www.sellnservice.com";

const categoryMap: Record<string, string> = {
  "sell-phones": "Phone",
  "sell-laptops": "Laptop",
  "sell-tablets": "Tablet",
  "sell-watches": "Watch",
};

interface BrandPageSeoProps {
  pageData: ProductPageData | undefined;
  categorySlug: string;
  brandSlug: string;
}

export const generateBrandPageSeo = ({
  pageData,
  categorySlug,
  brandSlug,
}: BrandPageSeoProps) => {
  const categoryName =
    categoryMap[categorySlug] || categorySlug;

  const brandData =
    pageData?.type === "brand"
      ? pageData.brand
      : null;

  const productData =
    pageData?.type === "product" ||
      pageData?.type === "variant"
      ? pageData.product
      : null;

  const isProductPage =
    pageData?.type === "product";

  const isVariantPage =
    pageData?.type === "variant";

  const brandName =
    brandData?.title ||
    productData?.brand_title ||
    "Brand";

  const brandSlugValue =
    brandData?.slug ||
    productData?.brand_slug ||
    brandSlug;

  const breadcrumbItems = [
    {
      name: "Home",
      url: baseUrl,
    },
    {
      name: categoryName,
      url: `${baseUrl}/${categorySlug}`,
    },
    {
      name: brandName,
      url: `${baseUrl}/${categorySlug}/${brandSlugValue}`,
    },
  ];

  // ✅ Product breadcrumb
  if (isProductPage || isVariantPage) {
    breadcrumbItems.push({
      name: productData?.name || "Product",
      url: `${baseUrl}/${categorySlug}/${productData?.slug}`,
    });
  }

  // ✅ Variant breadcrumb
  if (isVariantPage && pageData?.type === "variant") {
    breadcrumbItems.push({
      name: `${pageData.product.name} ${pageData.variant.name}`,
      url: `${baseUrl}/${categorySlug}/${pageData.variant.slug}`,
    });
  }

  const breadcrumbSchema =
    generateBreadcrumbSchema(breadcrumbItems);

  const productListSchema =
    pageData?.type === "brand"
      ? generateBrandProductListSchema({
        brandTitle: pageData.brand.title,
        products: pageData.products,
      })
      : null;

  const brandSchema =
    pageData?.type === "brand"
      ? generateBrandSchema({
        brandName: pageData.brand.title,
        brandSlug: pageData.brand.slug,
        categorySlug,
        categoryName,
      })
      : null;

  const productSchema =
    pageData?.type === "product"
      ? generateProductSchema(pageData)
      : null;

  return {
    breadcrumbSchema,
    productListSchema,
    brandSchema,
    productSchema,
  };
};