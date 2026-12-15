import React from 'react'
import './categorybrand.scss';
import Image from 'next/image';
import { CategoriesBrand } from '@/app/states/brandState';
import Link from 'next/link';


interface BrandProps {
  brandData: CategoriesBrand[];
}



const CategoryBrand = async ({ brandData }: BrandProps) => {

  return (
    <div className='select-your-device-container'>
      <div className="info-text-container">
                <div className="left">
                    <h2>Explore service</h2>
                    {/* <span>Get an instant quote in less than 60 seconds. Schedule a free pickup from your home or workplace.</span> */}
                </div>

            </div>
       <div className="card-conntainer">
                {brandData?.map((device, index) => {

                    return (
                        <Link
                            key={`${device.id}-${index}`}
                            href={`/${device.category}/${device.slug}`} 
                            className="cat-card">
                            <div className="gadget-img-container">
                                <Image
                                    src={device.image}
                                    alt={device.parent_title}
                                    fill
                                    className="device-bg-image"
                                    sizes="200px"
                                />
                            </div>
                            <div className="gadget-sell-text">
                                <h3>{device.parent_title}</h3>
                                <p>Estimate quick quotes</p>
                            </div>
                        </Link>
                    );
                })}
            </div>
    </div>
  )
}

export default CategoryBrand;