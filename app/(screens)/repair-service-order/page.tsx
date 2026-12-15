import { authOptions } from "@/app/api/auth/[...nextauth]/option";
import { getRepairOrderDeviceReportDetailAction } from "@/app/api/order/orders";
// import { OrderRepairDeviceService } from "@/app/components/OrderRepairDeviceService/OrderRepairDeviceService";
import { PageNotFound } from "@/app/components/PageNotfound/PageNotFound";
import RepairAddress from "@/app/components/RepairAddress/RepairAddress";
import { DeviceRepairReportDetails } from "@/app/states/orderState";
import { getServerSession, Session } from 'next-auth';

// ✅ Canonical for /repair-service-order?q_device_id=...
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ key?: string | string[] }>;
}) {
  const resolvedParams = await searchParams;
  const slugParam = resolvedParams.key;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;

  return {
    alternates: {
      canonical: slug
        ? `https://www.sellnservice.com/repair-service-order?key=${slug}`
        : "https://www.sellnservice.com/repair-service-order",
    },
  };
}

const RepairServiceOrderPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ key?: string | string[] }>;
}) => {
  const resolvedParams = await searchParams;
  const slugParam = resolvedParams.key;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
  const session: Session | null = await getServerSession(authOptions);

  if (!slug) {
    return (
      <PageNotFound />
    )
  }

  if (!session?.accessToken) {
    throw new Error("Unauthorized: No access token found.");
  }

  const serviceReportData: DeviceRepairReportDetails = slug
    ? await getRepairOrderDeviceReportDetailAction(session!.accessToken, slug!, session!.user.phone_number)
    : null;

  return (
    <div className="full-page-container">
      {/* <OrderRepairDeviceService serviceReportData={serviceReportData} session={session} slug={slug} /> */}
        <RepairAddress serviceReportData={serviceReportData} session={session} slug={slug}/>
    </div>
  );
};

export default RepairServiceOrderPage;
