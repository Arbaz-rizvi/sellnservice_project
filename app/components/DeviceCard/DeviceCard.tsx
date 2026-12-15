'use client';

import React from 'react';
import './devicecard.scss';
import Image from 'next/image';
import Link from 'next/link';
import { ProductSeries } from '@/app/states/productState';

// interface Device {
//   id: number;
//   name: string;
//   image: string;
//   slug: string;
//   price: number;
//   isTrending?: boolean;
// }

interface DeviceCardProps {
    device: ProductSeries;
    categorySlug: string;
    //   cityMultiplier?: number;
    productSlug: string
}

export const DeviceCard = ({ device, categorySlug }: DeviceCardProps) => {
    // Calculate city-adjusted price
    // const adjustedPrice = Math.round(device.price * cityMultiplier);

    // Link to single product page (not evaluation) so users can select variant first
    const linkHref = `/${categorySlug}/${device.slug}`;

    return (
        <Link
            href={linkHref}
            className="device-card"
        >
            <div className="device-card-image-container">
                {/* {device. && (
          <span className="trending-badge">TRENDING</span>
        )} */}
                {device ? (
                    <Image
                        src={device.image}
                        alt={device.name}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="device-image"
                    />
                ) : (
                    <div className="image-placeholder">No Image</div>
                )}
            </div>
            <div className="device-card-content">
                <span className="device-name">{device.name}</span>
                {/* <p className="device-price">
          {adjustedPrice > 0 ? `Up to ₹${adjustedPrice.toLocaleString('en-IN')}` : "Get quote in minutes"}
        </p> */}
                <button className="get-value-btn">
                    Get Final Quote
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </Link>
    );
};
