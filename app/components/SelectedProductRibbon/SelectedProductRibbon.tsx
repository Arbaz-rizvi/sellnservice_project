"use client"
import React, { useEffect, useState } from 'react'
import "./selectedproductribbon.scss";
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowCircleRight } from "@fortawesome/free-solid-svg-icons";
import { ProductColorState, ProductDetailState } from '@/app/states/productState';

interface SelectedProductRibbonProps {
  product_details: ProductDetailState | undefined;
  product_color: ProductColorState | undefined;
  categorySlug: string;
}

export const SelectedProductRibbon = ({ product_details, product_color, categorySlug }: SelectedProductRibbonProps) => {
  const [title, setTitle] = useState<string | null>(null);
  const [header, setHeader] = useState<string | null>(null)

  useEffect(() => {
    const titles: Record<string, string> = {
      "sell-phones": "Mobile Phone",
      "sell-tablets": "Tablet",
      "sell-laptops": "Laptop",
      "sell-watches": "Watches",
      "repair-phones": "Repair Mobile Phone",
      "repair-tablets": "Repair Tablets",
    };

    const header: Record<string, string> = {
      "sell-phones": "Sell Old",
      "sell-tablets": "Sell Old",
      "sell-laptops": "Sell Old",
      "sell-watches": "Sell Old",
      "repair-phones": "Repair",
      "repair-tablets": "Repair",
    };
    setHeader(header[categorySlug]);
    setTitle(titles[categorySlug]);
  }, [categorySlug]);

  return (
    <div className="strip-container">
      <div className="inner-strip-container">
        <div className="ribbon-title-container">
          <h1>{header}  {product_details?.results?.name ?? product_color?.results?.name}</h1>
        </div>

        <div className="page-steps">
          <Link href={`/`} className="steps">
            <h2>Home</h2>
            <FontAwesomeIcon
              icon={faArrowCircleRight}
              style={{ marginTop: "2px", color: "#ebb044" }}
            />
          </Link>
          <Link href={`/${categorySlug}`} className="steps">
            <h2>{header} {title}</h2>
            <FontAwesomeIcon
              icon={faArrowCircleRight}
              style={{ marginTop: "2px", color: "#ebb044" }}
            />
          </Link>
          <Link href={`/${categorySlug}/${product_details?.results?.brand_slug ?? product_color?.results?.brand_slug}`} className="steps">
            <h2>{header} {product_details?.results?.brand_title ?? product_color?.results?.brand_title}</h2>
            <FontAwesomeIcon
              icon={faArrowCircleRight}
              style={{ marginTop: "2px", color: "#ebb044" }}
            />
          </Link>
          <div className="steps">
            <h2>{header} {product_details?.results?.name ?? product_color?.results?.name}</h2>
            <FontAwesomeIcon
              icon={faArrowCircleRight}
              style={{ marginTop: "2px", color: "#ebb044" }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
