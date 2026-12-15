import { getRepairCitiesAction } from "@/app/api/cities/cities";
import { getRepairProductAttachedServiceAction, getRepairProductColorAction } from "@/app/api/product/products";
import { PageNotFound } from "@/app/components/PageNotfound/PageNotFound";
import { RepairDeviceService } from "@/app/components/RepairDevice/RepairDeviceService";
import { ProductAttachedServiceState } from "@/app/states/productState";
import { LocationState } from "@/app/states/questionnaireState";


export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ key1?: string | string[]; key2?: string | string[] }>;
}) {
  const resolvedParams = await searchParams;
  const slugParam = resolvedParams.key1;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;

  return {
    alternates: {
      canonical: slug
        ? `https://www.sellnservice.com/repair-service?q_id=${slug}`
        : "https://www.sellnservice.com/repair-service",
    },
  };
}


const RepairServicePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ key1?: string | string[]; key2?: string | string[] }>;
}) => {
  
   const {
    key1: slugParam,
    key2: colorParam,
  } = await searchParams;

    const { results }: LocationState = await getRepairCitiesAction();
   const { results: colorResults } = await getRepairProductColorAction(colorParam as string);



  if (!slugParam) {
      return (
        <PageNotFound />
      )
    }

  const serviceData: ProductAttachedServiceState = slugParam
    ? await getRepairProductAttachedServiceAction(slugParam as string)
    : null;
    
  return (
    <div className="full-page-container">
      <RepairDeviceService results={results} services={serviceData} colorResults={colorResults}/>
    </div>
  )
}

export default RepairServicePage;
