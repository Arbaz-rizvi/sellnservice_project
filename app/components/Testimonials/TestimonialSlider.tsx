'use client'

import React from 'react'
import "./testimonialslider.scss"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { TestimonialList, Testimonial } from '@/app/states/testimonialSate'

interface TestimonialSliderProps {
    testimonials: TestimonialList;

}


export const TestimonialSlider = ({ testimonials }: TestimonialSliderProps) => {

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
                slidesPerView: 3,
            },
            1025: {
                slidesPerView: 3,
            },

        },
    };
    return (
        <div className='testimonial-swiper-container'>
            <Swiper
                {...swiperParams}

                pagination={{ clickable: true }}
                navigation
                loop
                modules={[Pagination, Navigation]}
                className="swiper-container"
            >
                {testimonials.testimonials?.map((customer: Testimonial) => (

                    <SwiperSlide key={customer.id}>

                        <div key={customer.id}
                            // className="swiper-card-item"
                            className={`swiper-card-item ${testimonials.testimonials?.indexOf(customer) === 1 ? 'zoom-card' : ''}`}

                        >
                            <div className='photo-name-container'>
                                <div className="customer-photo">
                                    <Image
                                        src={customer.image}
                                        alt={customer.name}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                    />
                                </div>
                                <div className='customer-name-ratings'>
                                    <div className='name'>
                                        <h3>{customer.name}</h3>
                                    </div>
                                    <div className='ratings'>
                                        {Array.from({ length: customer.ratings }, (_, i) => (
                                            <FontAwesomeIcon key={i} icon={faStar} className='icon-design' />
                                        ))}
                                    </div>

                                </div>
                            </div>

                            <div className='customer-feedback'>
                                <h3>{customer.feedback}</h3>

                            </div>
                            <div className='testimonial-icon'></div>
                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>
        </div>

    )
}
