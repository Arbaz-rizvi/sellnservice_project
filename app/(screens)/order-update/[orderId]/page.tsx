import Address from "@/app/components/Address/Address";
// import { PageProps } from "@/.next/types/app/page";

// interface OrderUpdatePageProps {
//     params: {
//         orderId: string;
//     };
// }

type PageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

// ✅ Canonical for /order-update/[orderId]
export async function generateMetadata({ params }: PageProps) {
  const { orderId } = await params;

  return {
    alternates: {
      canonical: `https://www.sellnservice.com/order-update/${orderId}`,
    },
  };
}

const OrderUpdatePage = async ({ params }: PageProps) => {
    const { orderId } = await params;

    return (
     <div className="full-page-container">
         {/* <OrderUpdate orderId={orderId} /> */}
        <Address  orderId={orderId}/>
     </div>
       
    
    )
}

export default OrderUpdatePage;
