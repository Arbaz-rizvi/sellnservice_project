
import React from 'react'
import { UserOrderUpdate } from '@/app/components/UserOrderUpdate/UserOrderUpdate';

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/address-details",
    },
  };
}

const AddressDetails = () => {
  return (
    <div>            
      <UserOrderUpdate />
    </div>
  )
}

export default AddressDetails;