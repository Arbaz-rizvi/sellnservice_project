"use client";

import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import "./offerslider2.scss";
import { Result, Variant } from "@/app/states/offersState";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";

interface OfferSliceProps {
  exciting_offers: Result[];
}

export const OfferSlider2 = ({ exciting_offers }: OfferSliceProps) => {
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
      // 1600: {
      //   slidesPerView: 4,
      // },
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

                  <div className="product-badge">
                    <span className="badge-icon">✔</span>
                    Best Price
                  </div>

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
                    <h2>{product.parent?.name}</h2>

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
                  <div className="detail-container">
                    <div className="price-container">
                      <div className="price">
                        {/* <span><FontAwesomeIcon icon={faStar} className="icon" /> Best Price</span> */}
                        <h4>₹{selectedPrices[product.id] || ""}</h4>

                      </div>
                      <div className="get-heigh-value">
                        <div className="value-card">
                          <div className="trade-icon-container">
                            <FontAwesomeIcon icon={faArrowTrendUp} className="icon" />
                          </div>
                          <div className="trade-content">
                            <p>Get high value</p>
                            <span>Hassle-free selling</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="steps-container">

                      {/* <div className="steps">
                        <div className="steps-icon-container">
                          <FontAwesomeIcon icon={faShield} className="icon" />
                        </div>
                        <div className="steps-content">
                          <p>100% Secure</p>
                          <span>Safe & trusted</span>
                        </div>
                      </div>
                      <div className="steps">
                        <div className="steps-icon-container">
                          <FontAwesomeIcon icon={faBolt} className="icon" />
                        </div>
                        <div className="steps-content">
                          <p>Instant Quote</p>
                          <span>In less than 60s</span>
                        </div>
                      </div>

                      <div className="steps">
                        <div className="steps-icon-container">
                          <FontAwesomeIcon icon={faMotorcycle} className="icon" />
                        </div>
                        <div className="steps-content">
                          <p>Free Pickup</p>
                          <span>From your place</span>
                        </div>
                      </div> */}
                    </div>
                    <Link href={`${product.parent.product_category_slug}/${product.parent.slug}`}>
                      <button>Sell Now</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};