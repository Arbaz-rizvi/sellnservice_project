import { Banners } from '@/app/components/Banners/Banners'
// import { ExicitingOffers } from '@/app/components/ExcitingOffers/ExicitingOffers'
import { FooterBanner } from '@/app/components/FooterBanner/FooterBanner'
import MemoizedProductSellingDetail from '@/app/components/ProductSellingDetails/ProductSellingDetails'
import { HowSNSWork } from '@/app/components/SellNServiceWork/HowSNSWork'
import { ServiceCard } from '@/app/components/Services/ServiceCard'
// import { Blogs } from '@/app/components/Blogs/Blogs'
// import { Testimonials } from '@/app/components/Testimonials/Testimonials'
// import { WhyChooseUs } from '@/app/components/WhyChooseUs/WhyChooseUs'
import React from 'react'

export const HomeScreen = () => {
  
  return (
    <div className='full-page-container'>
      <Banners />
      <ServiceCard />
      <HowSNSWork />
      {/* <ExicitingOffers /> */}
      {/* <WhyChooseUs /> */}

      {/* <Blogs /> */}
      {/* <Testimonials /> */}
      <FooterBanner />
      <MemoizedProductSellingDetail />
    </div>
  )
}
