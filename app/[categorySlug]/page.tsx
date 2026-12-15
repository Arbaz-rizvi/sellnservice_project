// import React, { JSX } from 'react'
// import { PageProps } from '@/.next/types/app/page';
import Brands from '../components/Brands/Brands';
import FAQ from '../components/FAQ/FAQ';
// import { FooterBanner } from '../components/FooterBanner/FooterBanner';
import { Brandribbon } from '../components/BrandRibbon/Brandribbon';
// import { seoMetaAction } from '../api/seo/seo';
import dynamic from 'next/dynamic';
import { RepairPhoneSeo } from '../components/RepairPhoneSeo/RepairPhoneSeo';
import { RepairTabletSeo } from '../components/RepairTabletSeo/RepairTabletSeo';
import { brandListState } from '../states/brandState';
import { getCategoryBrandAction, getRepairCategoryBrandAction } from '../api/category/categories';
import { generateSellSchema } from '../lib/seo/sellSchema';
import { generateRepairSchema } from '../lib/seo/repairSchema';
import { generateBreadcrumbSchema } from '../lib/seo/breadcrumbSchema';
// import { PageNotFound } from '../components/PageNotfound/PageNotFound';
import { categoryMetadataConfig } from '../seo/categoryMetadata';
import { notFound } from "next/navigation";



const SeoPhoneContent = dynamic(() => import('../components/SeoPhoneContent/SeoPhoneContent').then(mod => mod.SeoPhoneContent));
const SeoTabletContent = dynamic(() => import('../components/SeoContent/SeoTabletContent').then(mod => mod.SeoTabletContent));


// interface CategoryPageProps {
//   params: {
//     categorySlug: string;
//   };
// }
export const revalidate = 3600;

export async function generateStaticParams() {
  return [
    { categorySlug: "sell-phones" },
    { categorySlug: "sell-tablets" },
    { categorySlug: "sell-laptops" },
    { categorySlug: "sell-watches" },
    { categorySlug: "repair-phones" },
    { categorySlug: "repair-tablets" },
  ];
}

const seoComponents = {
  "sell-phones": SeoPhoneContent,
  "sell-tablets": SeoTabletContent,
  "repair-phones": RepairPhoneSeo,
  "repair-tablets": RepairTabletSeo,
};

type Props = {
  params: Promise<{
    categorySlug: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { categorySlug } = await params;

  const staticMeta =
    categoryMetadataConfig[
    categorySlug as keyof typeof categoryMetadataConfig
    ];

  if (!staticMeta) {
    notFound();
  }

  return {
    ...staticMeta,

    twitter: {
      card: "summary_large_image",
      title: staticMeta.title,
      description: staticMeta.description,
      images: [
        "https://sellnservice-s3-prod.s3.amazonaws.com/media/extras/sns-homepage-banner.webp",
      ],
    },

    alternates: {
      canonical: `https://www.sellnservice.com/${categorySlug}`,
    },
  };
}

const CategoryToBrand = async ({ params }: Props) => {
  const { categorySlug } = await params;

  let brands: brandListState;

  if (categorySlug.startsWith("sell-")) {
    brands = await getCategoryBrandAction(categorySlug);
  } else {
    brands = await getRepairCategoryBrandAction(categorySlug);
  }

  if (!brands) {
  notFound();
}

  const categoryName = brands.title
    ?.replace("Sell ", "")
    .replace("Repair ", "");

  const schema = categorySlug.startsWith("sell-")
    ? generateSellSchema({
      category: categoryName!,
      categoryUrl: categorySlug,
      brands: brands.brands,
    })
    : generateRepairSchema({
      category: categoryName!,
      categoryUrl: categorySlug,
    });

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: "Home",
      url: "https://www.sellnservice.com",
    },
    {
      name: categoryName!,
      url: `https://www.sellnservice.com/${categorySlug}`,
    },
  ]);

  const SeoComponent = seoComponents[categorySlug as keyof typeof seoComponents];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <div className="full-page-container">
        <Brandribbon categorySlug={categorySlug} />

        <Brands
          categorySlug={categorySlug}
          brands={brands}
        />

        {SeoComponent && <SeoComponent />}

        <FAQ categorySlug={categorySlug} />
      </div>
    </>
  );
};

export default CategoryToBrand;
