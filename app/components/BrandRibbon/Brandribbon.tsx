"use client"
import React, { useEffect, useState } from "react";
import "./brandribbon.scss";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowCircleRight } from "@fortawesome/free-solid-svg-icons";

interface BrandRibbonProps {
  categorySlug: string;
}

export const Brandribbon = ({ categorySlug }: BrandRibbonProps) => {
  const [title, setTitle] = useState<string>();

  useEffect(() => {
    const titles: Record<string, string> = {
      "sell-phones": "Sell Old Mobile Phone",
      "sell-tablets": "Sell Old Tablet",
      "sell-laptops": "Sell Old Laptop",
      "sell-watches": "Sell Old Watches",
      "repair-phones": "Repair Mobile Phone",
      "repair-tablets": "Repair Tablets",


      "realme": "Realme Services",
      "iphone": "iPhone Services",
      "samsung": "Samsung Services",
      "oneplus": "Oneplus Services",
      "xiaomi": "Xiaomi Services",
    };

    setTitle(titles[categorySlug]);
  }, [categorySlug]);

  return (
    <div className="strip-container">
      <div className="inner-strip-container">
        {/* <div className="ribbon-title-container">
          <h1>{title} & Get Paid Instantly</h1>
        </div>
        <div className="features-container">
          <div className="features">
            <span>Instant Quote</span>
            <FontAwesomeIcon icon={faCheck} style={{ color: "#ebb044"}} />
          </div>
          <div className="features">
            <span>Free Pickup</span>
            <FontAwesomeIcon icon={faCheck} style={{ color: "#ebb044" }} />
          </div>
          <div className="features">
            <span>Fast Payment</span>
            <FontAwesomeIcon icon={faCheck} style={{ color: "#ebb044" }} />
          </div>
        </div> */}


        <div className="ribbon-title-container">
          <h1>
            {title}
          </h1>
        </div>

        <div className="page-steps">
          <Link href="/" className="steps">Home</Link>
          <span className="separator">
            <FontAwesomeIcon icon={faArrowCircleRight} />
          </span>
          <div className="steps">{title}</div>
        </div>
      </div>
    </div>
  );
};
