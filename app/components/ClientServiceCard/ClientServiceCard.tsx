"use client";

import React from "react";
import "./clientservicecard.scss";
import Image from "next/image";
import { NewProductSearchBar } from "../NewProductSearchBar/NewProductSearchBar";
// import { ChooseBrand } from "../ChooseBrand/ChooseBrand";
import { useScrollAnimation } from "@/app/CustomHooks/useScrollAnimation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Banner } from "@/app/states/banner";



interface NewServiceCardProps {
    banners?: Banner[];
    children?: React.ReactNode;
}

export const ClientServiceCard = ({ children, banners = [] }: NewServiceCardProps) => {


    const { ref: containerRef } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
    const { ref: textRef, isVisible: textVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });


    return (
        <div ref={containerRef} className="service-container">

            {/* ✅ Mobile Search FIRST */}
            <div className="mobile-search">
                <NewProductSearchBar />
            </div>

            {/* ✅ Banner */}
            <div className="background-banner-slider">
                <Swiper
                    slidesPerView={1}
                    effect="fade" // ✅ THIS enables fade
                    fadeEffect={{ crossFade: true }} // ✅ smooth fade
                    pagination={{ clickable: true }}
                    navigation
                    loop
                    autoplay={{
                        delay: 4000,
                        waitForTransition: true // ✅ IMPORTANT FIX
                    }}
                    speed={1500} // increase a bit
                    modules={[Pagination, Navigation, Autoplay, EffectFade]}
                    className="bbk-background-swiper"
                >
                    {/* {displayBanners?.map((banner) => ( */}
                    <SwiperSlide >
                        <div className="banner-bg-image-wrapper">
                            {/* {banners?.length > 0 && (
                                <Image
                                    src={banners[0].image}
                                    alt={banners[0].alt_txt}
                                    fill
                                    priority
                                    sizes="100vw"
                                />
                                )} */}
                            <Image
                                src={banners[0].image}
                                alt={banners[0].alt_txt}
                                fill
                                priority
                                sizes="100vw"
                                className="desktop-banner"
                            />

                            <Image
                                src={banners[0].web_mobile_image}
                                alt={banners[0].alt_txt}
                                fill
                                priority
                                sizes="100vw"
                                className="mobile-banner"
                            />
                        </div>
                    </SwiperSlide>
                    {/* // ))} */}
                </Swiper>
                <div className="banner-overlay"></div>
            </div>

            {/* ✅ Content */}
            <div
                className={`service-content ${textVisible ? "animate-in" : ""}`}
                ref={textRef}
            >
                <h2 className="main-title">Sell or Repair Old Devices <span>in Seconds</span> at Best Market Value</h2>

                <span className="subtitle">
                    Choose us for your next sale or repair of an old device instantly at a customised value just for you!
                </span>

                {/* Desktop Search */}
                <div className="desktop-search">
                    <NewProductSearchBar />
                </div>
                {/* HERE */}
                {children}
            </div>
        </div>
    );
};

