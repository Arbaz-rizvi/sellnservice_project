import ComingSoon from '@/app/components/ComingSoon/ComingSoon'
import React from 'react'

export function generateMetadata() {
  return {
    title: 'Become a Partner – Sell & Repair with SellNService',
    description: 'Partner with SellNService to grow your device resale and repair business. Join our network for fair pricing, pickup support and a trusted brand.',
    alternates: {
      canonical: "https://www.sellnservice.com/be-partner",
    },
  };
}

const BePartnerPage = () => {
    return (
        <div className=''>
            <ComingSoon/>
        </div>
    )
}

export default BePartnerPage
