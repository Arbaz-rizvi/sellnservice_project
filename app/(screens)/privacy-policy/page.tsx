import { PrivacyPolicy } from '@/app/components/PrivacyPolicy/PrivacyPolicy';
import React from 'react';

export async function generateMetadata() {
  return {
    title: 'Privacy Policy – SellNService',
    description: 'Read the SellNService Privacy Policy to learn how we collect, use, store and protect your personal data when you sell or repair devices with us.',
    alternates: {
      canonical: "https://www.sellnservice.com/privacy-policy",
    },
  };
}

const PrivacyPolicyPage = () => {
    return (
        <div className='full-page-container'>
          <PrivacyPolicy />
        </div>
    )
}

export default PrivacyPolicyPage;