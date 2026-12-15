'use client'
import React from 'react'
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react'
import { MostSellingBrand } from '@/app/states/brandState';
import { Pagination, Navigation } from 'swiper/modules'
import "./brandslider.scss"

interface BrandSliderProps {
    most_selling_products: MostSellingBrand[]
}

export const BrandSlider = ({ most_selling_products }: BrandSliderProps) => {

    
    const swiperParams = {
        spaceBetween: 20,
        slidesPerView: "auto" as const,
        centeredSlides: false,

        // loop : true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: true,
        },
        // navigation: true, // Enable navigation arrows
        pagination: {
            clickable: true,
        },

        breakpoints: {
            // when window width is <= 640px (mobile)
            640: {
                slidesPerView: 1,
            },
            // when window width is <= 768px (tablet)
            768: {
                slidesPerView: 2,
            },
            // when window width is <= 1024px (small desktop)
            1024: {
                slidesPerView: 4,
            },
            // when window width is <= 1800px (small desktop)
            1600: {
                slidesPerView: 5,
            }


        },
    };
    return (
        <div className="brand-slider-contianer">
            <Swiper
                {...swiperParams}

                pagination={{ clickable: true }}
                navigation
                loop
                modules={[Pagination, Navigation]}
                className="selling-brand-container"
            >

                {
                    most_selling_products?.map((product: MostSellingBrand) => (
                        <SwiperSlide key={Number(product.prod_id)}>
                            <div className='poupler-brand' key={Number(product.prod_id)}>
                                <div className='phone-image-container'>
                                    <Image
                                        src={product.prod_image}
                                        alt="Phone images"
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                    />
                                </div>
                                <div className='phone-detail-container'>
                                    <div className='modle-name-container'>
                                        <span style={{ textAlign: "start" }}>{product.product_name.substring(0, 20)}...</span>
                                    </div>
                                    <div className='brand-nav-container'>
                                        <div className='nav-icon'>
                                            <Image
                                                src={product.brand_image}
                                                alt="Phone images"
                                                fill
                                                priority
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                            />
                                        </div>
                                        <div className='nav-button'>
                                            <div className='button-icon'><button>→</button></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>

    )
}
