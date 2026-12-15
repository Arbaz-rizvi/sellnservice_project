import { TermsConditions } from '@/app/components/TermsConditions/TermsConditions';
import React from 'react'

export async function generateMetadata() {
  return {
    title: 'Terms & Conditions – SellNService',
    description: 'Review the SellNService Terms & Conditions covering device sales, repairs, pickups, payments and your responsibilities when using our services.',
    alternates: {
      canonical: "https://www.sellnservice.com/terms-conditions",
    },
  };
}

const TermsAndConditionsPage = async () => {
    return (
        <div className='full-page-container'>
          <TermsConditions />
        </div>
    )
}

export default TermsAndConditionsPage;