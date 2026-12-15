"use client";
import "./bannerslider.scss";
import React from "react";
import { Swiper, SwiperSlide, SwiperProps } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Banner, BannerListState } from "@/app/states/banner";
import dynamic from "next/dynamic";


// ✅ Named wrapper (fixes display-name + typing)
const SwiperWrapper: React.FC<SwiperProps> = ({ children, ...props }) => {
  return <Swiper {...props}>{children}</Swiper>;
};

// ✅ Set display name explicitly (ESLint happy)
SwiperWrapper.displayName = "SwiperWrapper";

const LazySwiper = dynamic(
  async () => SwiperWrapper,
  { ssr: false }
);

interface BannerListProps {
  bannersRes: BannerListState;
}

export const BannerSlider = ({ bannersRes }: BannerListProps) => {
  return (
    <LazySwiper
      slidesPerView={1}
      spaceBetween={0}
      pagination={{ clickable: true }}
      navigation
      loop
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      speed={900}
      modules={[Pagination, Navigation, Autoplay]}
      className="banner-slider"
    >
      {bannersRes &&
        bannersRes.banners?.slice(1).map((banner: Banner) => (
          <SwiperSlide key={banner.id}>
            <div className="banner-image-container">
              <Image
                src={banner.image}
                alt="banner"
                fill
                loading="lazy"
                // fetchPriority="high"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                className="banner-image"
              />
            </div>
          </SwiperSlide>
        ))}
    </LazySwiper>
  );
};
