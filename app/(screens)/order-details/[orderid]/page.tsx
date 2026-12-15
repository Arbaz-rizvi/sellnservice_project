import React from 'react';
import { getServerSession, Session } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/option';
import { getOrderDeviceReportAction } from '@/app/api/order/orders';
import { DetailsOrder, DeviceReport } from '@/app/states/orderState';
import { PageNotFound } from '@/app/components/PageNotfound/PageNotFound';
import { OrderNotFound } from '@/app/components/OrderNotFound/OrderNotFound';
import { NewOrderDetails } from '@/app/components/NewOrderDetails/NewOrderDetails';

type OrderDetailPageProps = {
  order_details: DetailsOrder | undefined;
  device_report: DeviceReport | undefined;
  error: null;
};

type PageProps = {
  params: Promise<{
    orderid: string;
  }>;
};

// ✅ Canonical for /order/[orderid]
export async function generateMetadata({ params }: PageProps) {
  const { orderid } = await params;

  return {
    alternates: {
      canonical: `https://www.sellnservice.com/order-details/${orderid}`,
    },
  };
}


const OrderDetailPage = async ({ params }: PageProps) => {
  const { orderid } = await params;
  const session: Session | null = await getServerSession(authOptions);

  if (!orderid) {
    return (
      <PageNotFound />
    )
  }

  if (!session?.accessToken) {
    throw new Error("Unauthorized: No access token found.");
  }

  const addResponse: OrderDetailPageProps = await getOrderDeviceReportAction(session?.accessToken, orderid)

  if (addResponse?.error === "Order not found") {
    return <OrderNotFound />;
    // or redirect to 404 using `notFound()` if you want to trigger Next.js's built-in 404
    // return notFound();
  }

  return (
    <div className=''>
      {/* <OrderDetailsPageComponent orderId={orderId} /> */}
      {/* <OrderDetailsPageComponent orderDetails={addResponse} /> */}
      <NewOrderDetails orderDetails={addResponse} />
    </div>
  )
}

export default OrderDetailPage;