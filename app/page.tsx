import { HomePage } from "./components/HomePage/HomePage";
import { getBlogAction } from "./api/blogs/blogs";
import { getExcitingOfferAction } from "./api/offers/ExcitingOffers";
import { getBannerAction } from "./api/fixtures/fixtures";
import { Suspense } from "react";
import { websiteSchema } from "./lib/seo/websiteSchema";
import { localBusinessSchema } from "./lib/seo/localBusinessSchema";
import { generateBreadcrumbSchema } from "./lib/seo/breadcrumbSchema";
import HomePageLoader from "./components/HomePageLoader/HomePageLoader";
import { getCategoryAction, getRepairCategoryAction } from "./api/category/categories";
import { getTopAppleAction } from "./api/product/products";
import { homeMetadata } from "./seo/homeMetadata";

export const revalidate = 3600;

export const metadata = homeMetadata;

export default async function Home() {
  const [blogs, exciting_offers, bannersData, categoriesData, repairData, topApples] = await Promise.all([
    getBlogAction(),
    getExcitingOfferAction(),
    getBannerAction(),
    getCategoryAction(),        // ← move here
    getRepairCategoryAction(),
    getTopAppleAction(),         // ← move here
  ]);

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: "Home",
      url: "https://www.sellnservice.com",
    },
  ]);

  const banners = bannersData?.banners || [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      {/* ✅ LocalBusiness Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      {/* ✅ Homepage brreadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <div>
        <Suspense fallback={<HomePageLoader/>}>
          <HomePage blogs={blogs} exciting_offers={exciting_offers} banners={banners} categories={categoriesData} repairCategories={repairData} topApples={topApples.results} />
        </Suspense>
      </div>
    </>

  );
}
