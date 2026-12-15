import { getBrandData } from '@/app/api/brands/brands';
import { Brandribbon } from '@/app/components/BrandRibbon/Brandribbon';
import { CategoryBrand2 } from '@/app/components/CategoryBrand/CategoryBrand2';
import React from 'react';

type PageProps = {
  params: Promise<{
    brandSlug: string;
  }>;
};


const Brand = async ({ params }: PageProps) => {
  const { brandSlug } = await params;

    const brandData = await getBrandData(brandSlug);

  return (
    <div className='full-page-container'>  
       <Brandribbon categorySlug={brandSlug} />
      <CategoryBrand2 brandData={brandData}/>
    </div>
  )
}

export default Brand;