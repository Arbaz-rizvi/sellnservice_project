import React from 'react'
import { BannerSlider } from '../BannerSlider/BannerSlider'
import { SearchBar } from '../ProductSearchBar/SearchBar'
import { getBannerAction } from '@/app/api/fixtures/fixtures'
import { BannerListState } from '@/app/states/banner'
import { HeroBanner } from './HeroBanner'
import "./banner.scss"

export const Banners = async () => {
  const bannersRes: BannerListState = await getBannerAction();
  const firstBanner = bannersRes.banners?.[0];
  return (
    <>
      <div className='banner-wrapper'>
        {firstBanner && <HeroBanner banner={firstBanner} />}
        <BannerSlider bannersRes={bannersRes} />
      </div>
      <SearchBar />
    </>

  )
}
