import { cache } from "react";
import { getDynamicPage } from "@/app/api/blogs/blogs";
import { CitiesPage } from "@/app/components/CitiesPage/CitiesPage";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    routeSlug: string;
  }>;
};

const getCachedDynamicPage = cache(async (routeSlug: string) => {
  return await getDynamicPage(routeSlug);
});

export async function generateMetadata({ params }: Props) {
  const { routeSlug } = await params;

  const metaData = await getCachedDynamicPage(routeSlug);

  if (!metaData) {
    notFound();
  }

  return {
    title: metaData.meta_title,
    description: metaData.meta_description,
    alternates: {
      canonical: `https://www.sellnservice.com/p/${routeSlug}`,
    },
  };
}

const DynamicRoutePage = async ({ params }: Props) => {
  const { routeSlug } = await params;

  const data = await getCachedDynamicPage(routeSlug);

  if (!data) {
    notFound();
  }

  return <CitiesPage data={data} />;
};

export default DynamicRoutePage;