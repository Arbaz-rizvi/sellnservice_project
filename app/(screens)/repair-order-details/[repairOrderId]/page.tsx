// import { RepairOrderDetails } from '@/app/components/RepairOrderDetail/RepairOrderDetails'
// import { PageProps } from '@/.next/types/app/page';
import { getServerSession, Session } from 'next-auth';
import { RepairDevicePickupOrder, ServiceReport } from '@/app/states/orderState';
import React from 'react'
import { getRepairDeviceOrderReportAction } from '@/app/api/order/orders';
import { authOptions } from '@/app/api/auth/[...nextauth]/option';
import { NewRepairOrderDetails } from '@/app/components/NewRepairOrderDetails/NewRepairOrderDetails';

export type RepairOrderDetailPageProps = {
  repair_order_details: RepairDevicePickupOrder | undefined;
  repair_device_report: ServiceReport | undefined;
};

type PageProps = {
  params: Promise<{
    repairOrderId: string;
  }>;
};

// ✅ Canonical for /repairorder/[repairOrderId]
export async function generateMetadata({ params }: PageProps) {
  const { repairOrderId } = await params;

  return {
    alternates: {
      canonical: `https://www.sellnservice.com/repair-order-details/${repairOrderId}`,
    },
  };
}


const Repairorder = async ({ params }: PageProps) => {
  const { repairOrderId } = await params;
  const session: Session | null = await getServerSession(authOptions);
  if (!session?.accessToken) {
    throw new Error("Unauthorized: No access token found.");
  }

  const devResponse: RepairOrderDetailPageProps = await getRepairDeviceOrderReportAction(session?.accessToken, repairOrderId)
  
  return (
    <div>
       {/* <RepairOrderDetails devRes={devResponse} /> */}
       <NewRepairOrderDetails devRes={devResponse}/>
    </div>
  )
}

export default Repairorder
