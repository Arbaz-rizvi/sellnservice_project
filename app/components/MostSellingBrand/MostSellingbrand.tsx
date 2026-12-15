import React from 'react'
import './mostselling.scss';
import { getMostSellingBrandProductAction } from '@/app/api/brands/brands';
import { MostSellingBrandList } from '@/app/states/brandState';
import { BrandSlider } from './BrandSlider';

interface BrandSellingProps {
  categorySlug: string;
}

const MostSellingbrand = async ({categorySlug}: BrandSellingProps) => {

  const most_selling_brands: MostSellingBrandList = await getMostSellingBrandProductAction(categorySlug);

  return (
    <div className='mostsellingbarnd-container'>
      <div className='mostselling-inner-container'>
        <h1 className="heading">Most Selling <span>Brand</span></h1>
        {
          most_selling_brands.most_selling_products !== null && (
            <BrandSlider most_selling_products={most_selling_brands.most_selling_products} />
          )
        }

      </div>
    </div>
  )
}


export default MostSellingbrand;