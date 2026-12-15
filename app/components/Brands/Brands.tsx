import React from 'react'
import './brands.scss';
import Image from 'next/image';
import { brandListState, Brand } from '@/app/states/brandState';
import Link from 'next/link';


interface BrandsProps {
  categorySlug: string;
  brands: brandListState;
}

// const categoryMap: Record<string, string> = {
//   "sell-phones": "Phone",
//   "sell-laptops": "Laptop",
//   "sell-tablets": "Tablet",
//   "sell-watches": "Watch",
//   "repair-phones": "Phone",
//   "repair-tablets": "Tablet"
// };

const Brands = async ({ categorySlug, brands }: BrandsProps) => {
  // const brands: brandListState = await getCategoryBrandAction(categorySlug)
  

  return (
    <div className='page-container'>
      <h2>Select Brand</h2>
      {/* <p>Choose your {categoryMap[categorySlug]}&apos;s brand</p> */}
      <div className='Brand-container'>
        {brands.brands !== undefined &&
          brands.brands.map((brand: Brand) => (
            <Link href={`/${categorySlug}/${brand.slug}`} className='brand-items' key={brand.id}>
            <div className="brand-img-container">
              <Image
                src={brand.image}
                alt="Phone images"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
              />
            </div>
            <div className="brand-name-container">
              <p>{brand.title}</p>
            </div>
            </Link>
          ))
        }
      </div>

    </div>
  )
}

export default Brands;