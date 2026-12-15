'use client';

import React from 'react';
import './needhelp.scss';
import Link from 'next/link';

export const NeedHelp = () => {
  return (
    <div className="need-help">
      <h3 className="need-help-title">Support</h3>
      <p className="need-help-text">
        Can&apos;t find your specific condition? Chat with our dedicated team for 24x7 assistance. 
      </p>
      <Link href="/contact-us" className="contact-support-btn">
        Contact Support
      </Link>
    </div>
  );
};
