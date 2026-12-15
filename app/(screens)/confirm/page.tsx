import React from 'react'
import { ProductPrice } from '../../components/SellNow/ProductPrice';

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/confirm",
    },
  };
}

const SellNow = async () => {
    return (
        <div className='full-page-container'>
          <ProductPrice />
        </div>
    )
}

export default SellNow;