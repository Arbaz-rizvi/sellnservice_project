import React from 'react'
import Image from 'next/image';
import "./servicecard.scss"
import Link from 'next/link';
import { Category, CategoryListState, RepairCategoryListState, RepairCategory } from '@/app/states/categoryState';
import { getCategoryAction, getRepairCategoryAction } from '@/app/api/category/categories';


export const ServiceCard = async () => {
  const { categories, error }: CategoryListState = await getCategoryAction();
  const { repair_categories }: RepairCategoryListState = await getRepairCategoryAction();
  
  if (error) {
    return <div>Error Loading Page: {error}</div>;
  }
  return (
    <div className="services-container">
      <div className="category-text">
        <span style={{ fontSize: "20px", fontWeight: "bold" }}>--- Explore Services ---</span>
      </div>
      <div className="services-grid">
        {categories?.map((service: Category) => (

          <Link href={`${service.slug}`} key={service.id}>
            <div className="service-card">
              <div className="service-image-container">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
              <h3 className="service-name">{service.title}</h3>
            </div>
          </Link>
        ))}
        {repair_categories?.map((service: RepairCategory) => (
          <Link href={`${service.slug}`} key={service.id}>
        
            <div className="service-card">
     
              <div className="service-image-container">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
              <h3 className="service-name">{service.title}</h3>
            </div>
          </Link>
        ))}
        </div>
        {/* <div className='service-heading'><p>--- Repair Your Device ---</p></div>
         <div className="services-grid">
        {repair_categories?.map((service: RepairCategory) => (
          <Link href={`${service.slug}`} key={service.id}>
        
            <div className="service-card">
     
              <div className="service-image-container">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
              <h3 className="service-name">{service.title}</h3>
            </div>
          </Link>
        ))}
      </div> */}
    </div>
  )
}
