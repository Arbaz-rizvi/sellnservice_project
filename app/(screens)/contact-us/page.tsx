import { ContactUs } from '@/app/components/ContactUs/ContactUs';
import React from 'react';

export function generateMetadata() {
  return {
    title: 'Contact SellNService – Support, Pickup & Order Help',
    description: 'Get in touch with SellNService for device pickup, order tracking or support. Call +91 9810314831 or email [support@sellnservice.com](mailto:support@sellnservice.com) — we are here to help.',
    alternates: {
      canonical: "https://www.sellnservice.com/contact-us",
    },
  };
}

const ContactPage = () => {
  return (
    <div>
      <ContactUs />
    </div>
  )
}

export default ContactPage;