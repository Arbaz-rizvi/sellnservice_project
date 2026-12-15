import { ProductPriceReview } from '@/app/components/ProductPriceReview/ProductPriceReview';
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
      <ProductPriceReview  orderId={orderId}/>
    </div>
  )
}

export default AddressDetails;