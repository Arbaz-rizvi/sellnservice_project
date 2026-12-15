// import { PageProps } from '@/.next/types/app/page';
import React from 'react'
import { getServerSession, Session } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/option';
import { DeviceRepairReportDetails } from '@/app/states/orderState';
import { getRepairOrderDeviceReportDetailAction } from '@/app/api/order/orders';
// import { OrderRepairDeviceService } from '@/app/components/OrderRepairDeviceService/OrderRepairDeviceService';
import { PageNotFound } from '@/app/components/PageNotfound/PageNotFound';
import RepairAddress from '@/app/components/RepairAddress/RepairAddress';


type PageProps = {
  params: Promise<{
    repairOrderId: string;
  }>;
};

// ✅ Canonical for /repair-update-order/[repairOrderId]
export async function generateMetadata({ params }: PageProps) {
  const { repairOrderId } = await params;

  return {
    alternates: {
      canonical: `https://www.sellnservice.com/repair-update-order/${repairOrderId}`,
    },
  };
}

const RepairUpdateOrderPage = async ({ params }: PageProps) => {
  const { repairOrderId } = await params;

  if (!repairOrderId) {
    return (
      <PageNotFound />
    )
  }

  const session: Session | null = await getServerSession(authOptions);
  if (!session?.accessToken) {
    throw new Error("Unauthorized: No access token found.");
  }

  const serviceReportData: DeviceRepairReportDetails = repairOrderId
    ? await getRepairOrderDeviceReportDetailAction(session!.accessToken, repairOrderId!, session!.user.phone_number)
    : null;

  return (
    <div className='full-page-container'>
          {/* <OrderRepairDeviceService serviceReportData={serviceReportData} session={session} slug={repairOrderId} /> */}
          <RepairAddress serviceReportData={serviceReportData} session={session} slug={repairOrderId}/>
    </div>
  )
}

export default RepairUpdateOrderPage;
