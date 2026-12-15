// import { UserOrderUpdate } from '@/app/components/UserOrderUpdate/UserOrderUpdate';
import Address from '@/app/components/Address/Address';
import React from 'react';

type PageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/confirm-orders",
    },
  };
}

const AddressDetails = async ({ params }: PageProps) => {
  const { orderId } = await params;

  return (
    <div className='full-page-container'>   
    <Address  orderId={orderId}/>         
      {/* <UserOrderUpdate /> */}
    </div>
  )
}

export default AddressDetails;