'use client'

import React from 'react'
import "./selectyourdevice.scss"
import Image from "next/image";
import Link from "next/link";
import { useScrollAnimation } from '@/app/CustomHooks/useScrollAnimation';
import { Category } from '@/app/states/categoryState';

interface SelectYourDeviceProps {
    categories: Category[],
    repair_categories: Category[]

}


export const SelectYourDevice = ({ categories, repair_categories }: SelectYourDeviceProps) => {
    const { ref: containerRef } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
    const { isVisible: isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
    // const [showAll, setShowAll] = useState(false);

    const allCategories = [...categories, ...repair_categories];

    return (
        <div ref={containerRef} className={`select-your-device-container ${isVisible ? 'animate-in' : ''}`}>
            <div className="info-text-container">
                <div className="left">
                    <h2>Explore service</h2>
                    <span>Get an instant quote in less than 60 seconds. Schedule a free pickup from your home or workplace.</span>
                </div>

            </div>
            <div className="card-conntainer">
                {allCategories?.map((device, index) => {
                    // const meta = deviceMetaMap[device.slug] || {};

                    return (
                        <Link
                            href={device.slug}
                            key={`${device.id}-${index}`}
                            className="gadget-card">
                            <div className="gadget-img-container">
                                <Image
                                    src={device.image}
                                    alt={device.title}
                                    fill
                                    className="device-bg-image"
                                    sizes="200px"
                                />
                            </div>
                            <div className="gadget-sell-text">
                                <h3>{device.title}</h3>
                                <p>Estimate quick quotes</p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    )
}