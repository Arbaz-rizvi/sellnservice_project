"use client"
import React from 'react'
import "./blogslider.scss";
import { Swiper, SwiperSlide } from 'swiper/react'
import Image from 'next/image';
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import { BLog, BlogListState } from '@/app/states/blogState';
import Link from 'next/link';

interface BlogProps {
    blogs: BlogListState
}

export const BlogSlider = ({ blogs }: BlogProps) => {
    const swiperParams = {
        spaceBetween: 0,
        slidesPerView: 1,
        centeredSlides: false,
        speed: 800, // ← smooth transition duration
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            clickable: true,
        },
        navigation: true,
        loop: true,
        breakpoints: {
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
            1600: { slidesPerView: 4 }
        },
    };

    return (
        <>
            {/* <span className='blg-text'>From The Blog</span> */}
            <h2>Technopedia</h2>
            <p className='blg-para'>Explore guides, tips, and the latest news from the tech trade-in world.</p>

            <div className='blog-slider-container'>
                <div className="inner-blog-slider-container">
                    <Swiper
                        {...swiperParams}
                        modules={[Pagination, Navigation, Autoplay]}
                        className="blogs-header-container"
                    >
                        {blogs?.blogs?.length > 0 && blogs.blogs.map((blog: BLog) => (
                            <SwiperSlide key={blog.id}>
                                <Link href={`blog-details/${blog.slug}`} className="blogs-container">
                                    {/* <div className="blogs-container"> */}
                                    <div className="blogs-img-congtainer">
                                        <Image
                                            src={blog.image}
                                            alt=""
                                            fill
                                            priority
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 65vw"
                                            className="service-image"
                                        />
                                    </div>
                                    <div className="blogs-details-container">
                                        <div className="inner-blogs-details-container">
                                            <div className="publish-date-container">
                                                <p> <span>s</span> Surura</p>
                                                <span>{blog.created}</span>
                                            </div>
                                            <div className="written-blogs-container">
                                                <span>{blog.title}</span>
                                            </div>
                                            <Link href={`blog-details/${blog.slug}`} className="blogs-button-container">
                                                <button>Read Article <span className="arrow">➚</span></button>
                                            </Link>

                                        </div>
                                    </div>
                                    {/* </div> */}
                                </Link>

                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <Link href="/blogs" className='all-article'>View All Article →</Link>
            </div>
        </>
    );
};