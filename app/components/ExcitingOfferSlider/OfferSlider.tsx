"use client";

import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import "./offerslider.scss";
import { Result, Variant } from "@/app/states/offersState";
import Link from "next/link";

interface OfferSliceProps {
  exciting_offers: Result[];
}

export const OfferSlider = ({ exciting_offers }: OfferSliceProps) => {
  const [selectedPrices, setSelectedPrices] = useState<{
    [key: string]: number;
  }>({});

  const handleVariantChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    product: Result
  ) => {
    const selectedVariant = product.parent?.variants.find(
      (variant) => variant.variant === e.target.value
    );
    if (selectedVariant) {
      setSelectedPrices((prevPrices) => ({
        ...prevPrices,
        [product.id]: selectedVariant.market_retail_price,
      }));
    }
  };

  useEffect(() => {
    const initialPrices: { [key: string]: number } = {};
    exciting_offers.forEach((product) => {
      if (product.parent?.variants?.length > 0) {
        // Assuming the first variant is the default
        initialPrices[product.id] =
          product.parent.variants[0].market_retail_price;
      }
    });
    setSelectedPrices(initialPrices);
  }, [exciting_offers]);
  const swiperParams = {
    spaceBetween: 20,
    slidesPerView: "auto" as const,
    centeredSlides: false,

    // loop : true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: true,
    },
    pagination: {
      clickable: true,
    },

    breakpoints: {
      640: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
      1600: {
        slidesPerView: 4,
      },
    },
  };
  return (
    <div className="excitingoffer-card-items">
      <Swiper
        {...swiperParams}
        pagination={{ clickable: true }}
        navigation
        loop
        modules={[Pagination, Navigation]}
        className="exciting-offer-container"
      >
        {exciting_offers.map((product: Result) => (
          <SwiperSlide key={product.id}>
            <div key={product.id} className="excitingoffer-card-item">
              <div className="excitingoffer-card-item-image">
                <div className="product-image">
                  <Image
                    src={product.parent.image}
                    alt={product.parent.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  />
                </div>
                <div className="product-detail-container">
                  <div className="product-name">
                    <h3>{product.parent?.name}</h3>
                  </div>
                  <div className="detail-container">
                    <div className="price-container">
                      <span>₹ {selectedPrices[product.id] || ""}</span>
                    </div>
                    <div className="product-varient">
                    <label
                        htmlFor={`variant-${product.id}`}
                        className="sr-only"
                      >
                        Select memory variant
                      </label>

                      <select
                        id={`variant-${product.id}`}
                        className="varient-button"
                        onChange={(e) => handleVariantChange(e, product)}
                      >
                        {product.parent?.variants?.map((variant: Variant) => (
                          <option key={variant.id} value={variant.variant}>
                            {variant.variant}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="produc-description">
                    <span>
                      {product.description}
                      <br />
                    </span>
                  </div>
                  <Link
                    href={`${product.parent.product_category_slug}/${product.parent.slug}`}
                    className="button-container"
                  >
                    <button>Sell Now</button>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
