import React, { useEffect, useRef, useState } from 'react'
import "./selectedvariantribbon.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowCircleRight } from "@fortawesome/free-solid-svg-icons";
import { Order } from '@/app/states/orderState';
import Link from 'next/link';

interface OrderDetailProps {
  order: Order | null | undefined;
}

export const SelectedVariantRibbon = ({ order }: OrderDetailProps) => {
  const [title, setTitle] = useState<string | null>(null);
  const [header, setHeader] = useState<string | null>(null)
  const stepsRef = useRef<HTMLDivElement>(null);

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
    
    if (order) {
      setHeader(header[order.prod_category_slug]);
      setTitle(titles[order.prod_category_slug]);
    }

  if (!stepsRef.current) return;

  const container = stepsRef.current;

  // Delay ensures DOM/layout is ready
  const timeout = setTimeout(() => {
    container.scrollTo({
      left: container.scrollWidth,
      behavior: "smooth"
    });
  }, 50); // 50ms enough for layout

  return () => clearTimeout(timeout);

  }, [order]);

  return (
    <div className="strip-container">
      <div className="inner-strip-container">
        <div className="ribbon-title-container">
          <h1>{header} {order?.product} ( {order?.variant} )</h1>
        </div>

        <div className="page-steps" ref={stepsRef}>
          <Link href={`/`} className="steps">
            <h2>Home</h2>
            <FontAwesomeIcon
              icon={faArrowCircleRight}
              style={{ marginTop: "2px", color: "#ebb044" }}
            />
          </Link>
          {order && (
            <>
              <Link href={order.prod_category_slug} className="steps">
                <h2>{header} {title}</h2>
                <FontAwesomeIcon
                  icon={faArrowCircleRight}
                  style={{ marginTop: "2px", color: "#ebb044" }}
                />
              </Link>
              <Link href={`/${order.prod_category_slug}/${order.brand_slug}`} className="steps">
                <h2>{header} {order?.brand_title}</h2>
                <FontAwesomeIcon
                  icon={faArrowCircleRight}
                  style={{ marginTop: "2px", color: "#ebb044" }}
                />
              </Link>
              <Link href={`/${order.prod_category_slug}/${order.brand_slug}/${order.prod_slug}`} className="steps">
                <h2>{header} {order?.product}</h2>
                <FontAwesomeIcon
                  icon={faArrowCircleRight}
                  style={{ marginTop: "2px", color: "#ebb044" }}
                />
              </Link>
            </>
          )}

          <div className="steps">
            <h2>{header} {order?.product} ( {order?.variant} )</h2>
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
