import React from 'react'
import "./herobanner.scss"
// import Image from 'next/image';

interface Banner {
    id: number;
    image: string;
    mobile_image: string;
    // web_mobile_image: string;
    alt_txt: string;
};

/* eslint-disable @next/next/no-img-element */
export const HeroBanner = ({ banner }: { banner: Banner }) => {
  return (
    <div className="hero-banner">
      <img
        src={banner.image}
        alt="Banner"
        fetchPriority="high"
        decoding="async"
        className="hero-banner-img"
      />
    </div>
  )
}
