import React from 'react'
import "./ordernotfound.scss";
import Image from 'next/image';
import Link from 'next/link';



export const OrderNotFound = () => {
  return (
    <div className='page-not-found'>
        <div className="inner-page-not-found">
            
            <div className="page-not-found-body">
                <Image
                              src="/images/pagenotfound.svg"
                              alt=""
                              fill
                              priority
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                              className="service-image"
                            />
            </div>
            <div className="footer-text-container">
                <span>We’re sorry, the order you requested could not be found.</span>
            </div>
            <div className="go-to-home-button-container">
            <Link href="/" className='home-navigation'>
              Go To Home
              </Link>
            </div>
        </div>
    </div>
  )
}
