import { CookiesPolicy } from '@/app/components/CookiesPolicy/CookiesPolicy';
import React from 'react';

export function generateMetadata() {
  return {
    title: 'Cookies Policy – SellNService',
    description: 'Understand how SellNService uses cookies and similar technologies to improve your browsing experience, and how you can manage your cookie preferences.',
    alternates: {
      canonical: "https://www.sellnservice.com/cookies-policy",
    },
  };
}

const CookiesPolicyPage = () => {
    return (
        <div className='full-page-container'>
          <CookiesPolicy />
        </div>
    )
}

export default CookiesPolicyPage;