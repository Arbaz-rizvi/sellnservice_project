import { ModelsSearchBar } from '@/app/components/ModelsSearchBar/ModelsSearchBar';
import { Products } from '@/app/components/Products/Products';
import React from 'react'
import { BrandProductRibbon } from '@/app/components/BrandProductRibbon/BrandProductRibbon';
import { getProductBySlugAction, getProductBySlugAction2, getRepairBySlugAction } from '@/app/api/product/products';
import { ProductVarient } from '@/app/components/ProductVariant/ProductVarient';
import OrderManager from '@/app/components/OrderManager/OrderManager';
// import { RepairProductColor } from '@/app/components/RepairProductColor/RepairProductColor';
import { ProductPageData, RepairProductPageData } from '@/app/states/productState';
// import NotFound from './not-found';
// import { PageNotFound } from '@/app/components/PageNotfound/PageNotFound';
// import ComingSoon from '@/app/components/ComingSoon/ComingSoon';
import { generateBrandPageSeo } from './seo';
import { notFound } from 'next/navigation';
import { RepairProductColor2 } from '@/app/components/RepairProductColor/RepairProductColor2';
import { getCitiesAction } from '@/app/api/cities/cities';
// import { RepairProductColor } from '@/app/components/RepairProductColor/RepairProductColor';

type PageProps = {
  params: Promise<{
    brandSlug: string;
    categorySlug: string;
  }>;
};

const categoryMap: Record<string, string> = {
  "sell-phones": "Phone",
  "sell-laptops": "Laptop",
  "sell-tablets": "Tablet",
  "sell-watches": "Watch",
  "repair-phones": "Phone",
  "rapair-tablets": "Tablet"
};

export async function generateMetadata({ params }: PageProps) {
  const { brandSlug, categorySlug } = await params;

  let pageData: ProductPageData | undefined;
  let repairData: RepairProductPageData | undefined;

  if (categorySlug.startsWith("sell-")) {
    pageData = await getProductBySlugAction(categorySlug, brandSlug);
  } else {
    repairData = await getRepairBySlugAction(categorySlug, brandSlug);
  }


  const data = pageData || repairData;

  if (!data || "error" in data) {
    notFound();
  }

  let canonical = "";
  let title = "";
  let description = "";

  if (data.type === "brand") {
    const categoryName = categoryMap[categorySlug];
    title = `Sell ${data.brand.title} ${categoryName} Online with Fast Payment in Major Cities`;
    description = `Sell your ${data.brand.title} ${categoryName.toLowerCase()} online with competitive resale offers and free doorstep collection. We provide secure payment processing and data wiping for all ${data.brand.title} models across India.`;
    canonical = `https://www.sellnservice.com/${categorySlug}/${brandSlug}`;
  }

  if (data.type === "repair_brand") {
    const categoryName = categoryMap[categorySlug];
    title = `Repair ${data.brand_title} ${categoryName} with Expert Service Across India`;
    description = `Get your ${data.brand_title} ${categoryName.toLowerCase()} repaired by certified technicians using genuine parts. Enjoy free doorstep pickup, transparent pricing, and reliable repair service for all ${data.brand_title} models across India.`;
    canonical = `https://www.sellnservice.com/${categorySlug}/${brandSlug}`;
  }

  if (data.type === "product") {
    switch (categorySlug) {

      case "sell-phones":
        title = `Sell ${data.product.name} Online & Get Fast Resale Payment`;
        break;

      case "sell-laptops":
        title = `Sell ${data.product.name} Online with Instant Cash Payment`;
        break;

      case "sell-tablets":
        title = `Sell ${data.product.name} Online for Competitive Resale Price`;
        break;

      case "sell-watches":
        title = `Sell ${data.product.name} Online with Free Pickup & Secure Payment`;
        break;

      default:
        title = `Sell ${data.product.name} Online`;
    }

    const categoryName = categoryMap[categorySlug]?.toLowerCase();

    description = `Sell your ${data.product.name} online with competitive market price. Get instant valuation, free pickup, and secure payment with SellNService. Trusted ${categoryName} selling service across India.`;

    canonical = `https://www.sellnservice.com/${categorySlug}/${data.product.slug}`;
  }


  if (data.type === "repair_product") {
    switch (categorySlug) {

      case "repair-phones":
        title = `Repair ${data.product.name} with Fast & Reliable Service`;
        break;

      case "repair-laptops":
        title = `Repair ${data.product.name} with Expert Laptop Repair`;
        break;

      case "repair-tablets":
        title = `Repair ${data.product.name} with Professional Tablet Repair`;
        break;

      case "repair-watches":
        title = `Repair ${data.product.name} with Trusted Watch Repair`;
        break;

      default:
        title = `Repair ${data.product.name}`;
    }

    const categoryName = categoryMap[categorySlug]?.toLowerCase();

    description = `Get your ${data.product.name} repaired by certified technicians with genuine parts, free doorstep pickup, and hassle-free service. Trusted ${categoryName} repair service across India with SellNService.`;

    canonical = `https://www.sellnservice.com/${categorySlug}/${data.product.slug}`;
  }



  if (data.type === "variant") {
    title = `Sell Used ${data.product.name} ${data.variant.name} | Get ₹${data.variant.price} Instantly`;
    description = `Sell your ${data.product.name} ${data.variant.name} for ₹${data.variant.price}. Professional doorstep pickup and instant bank transfer.`;
    canonical = `https://www.sellnservice.com/${categorySlug}/${data.variant.slug}`;
  }

  if (data.type === "repair_product") {
    canonical = `https://www.sellnservice.com/${categorySlug}/${data.product.slug}`;
  }

  return {
    title,
    description,
    // ✅ OpenGraph ONLY for Product Pages
    ...(data.type === "product" && {
      openGraph: {
        title,
        description,
        url: canonical,
        images: [
          {
            url: data.product.image,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [data.product.image],
      },
    }),
    alternates: {
      canonical,
    },
  };
}
const BrandToProduct = async ({ params }: PageProps) => {
  const { brandSlug, categorySlug } = await params;

  let pageData: ProductPageData | undefined;
  let repairData: RepairProductPageData | undefined;

  if (categorySlug.startsWith("sell-")) {
    pageData = await getProductBySlugAction2(categorySlug, brandSlug)


  } else {
    repairData = await getRepairBySlugAction(categorySlug, brandSlug)
  }

  const cities = await getCitiesAction()

  const data = pageData || repairData

  if (!data) {
    notFound();
  }

  const {
    breadcrumbSchema,
    productListSchema,
    brandSchema,
    productSchema,
  } = generateBrandPageSeo({
    pageData,
    categorySlug,
    brandSlug,
  });


  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSchema),
          }}
        />
      )}
      {/* ✅ Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {productListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productListSchema),
          }}
        />
      )}

      {brandSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(brandSchema),
          }}
        />
      )}
      <div className=''>
        {/* {
          !(repairData && repairData.type === "repair_brand") && (
            <BrandProductRibbon
              data={data}
              categorySlug={categorySlug}
            />
          )
        } */}

        <BrandProductRibbon data={data} categorySlug={categorySlug} />
        {
          pageData && pageData.type === "brand" && (
            <>
              <ModelsSearchBar brandSlug={brandSlug} categorySlug={categorySlug} />
              <Products brandSlug={brandSlug} categorySlug={categorySlug} products={pageData.products} nextUrl={pageData.next} />
            </>
          )
        }
        {
          repairData && repairData.type === "repair_brand" && (
            <>
              <ModelsSearchBar brandSlug={brandSlug} categorySlug={categorySlug} />
              <Products brandSlug={brandSlug} categorySlug={categorySlug} products={repairData.products} />
              {/* <ComingSoon /> */}
            </>
          )
        }
        {pageData &&
          pageData.type === "product" && (
            <ProductVarient categorySlug={categorySlug} product_details={pageData.product} />
          )}
        {
          pageData &&
          pageData.type === "variant" && (
            <>
              <OrderManager product_variant={pageData} cities={cities} />
            </>

          )
        }
        {
          repairData &&
          repairData.type === "repair_product" && (
            <>
              {/* <RepairProductColor repair_product_color={repairData.product} categorySlug={categorySlug} /> */}
              <RepairProductColor2 repair_product_color={repairData.product} />
            </>
          )
        }
      </div>
    </>

  )
}

export default BrandToProduct;


