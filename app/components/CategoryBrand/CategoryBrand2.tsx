import React from 'react'
import './categorybrand2.scss';
import Image from 'next/image';
import { CategoriesBrand } from '@/app/states/brandState';
import Link from 'next/link';
import { getDeviceIcon } from './getDeviceIcon';

interface BrandProps {
    brandData: CategoriesBrand[];
}

export const CategoryBrand2 = ({ brandData }: BrandProps) => {

    return (
        <div className="full-page-container">
            <h3>Select Categories</h3>
            <div className="category-brand2-container">
                <div className="inner-category-brand2-container">
                    {brandData?.map((device, index) => {
                        return (
                            <Link
                                key={`${device.id}-${index}`}
                                href={`/${device.category}/${device.slug}`}
                                className="category-brand-card">
                                <div className="card-content">
                                    <Image
                                        src={device.image}
                                        alt={device.parent_title}
                                        className="brand-logo"
                                        width={48}
                                        height={48}
                                    />

                                    <div className="text-content">
                                        <h2>{device.parent_title}</h2>
                                    </div>
                                </div>

                                <div className="phone-icon">
                                    {getDeviceIcon(device.category)}
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}