"use client"
import './repairlocation.scss'
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { Location } from '@/app/states/questionnaireState';
import { useRouter } from 'next/navigation'
import { RepairOrder } from '@/app/states/orderState';
import { decryptData } from '@/app/utils/encryption';

interface CityLocationPageProps {
    results: Location[] | undefined;
}

export const RepairCityLocation = ({ results }: CityLocationPageProps) => {
    const router = useRouter();
    const [selectedCity, setSelectedCity] = useState<Location | null>(null);
    const [order, setOrder] = useState<RepairOrder | null>(null);
    useEffect(() => {
        const stored = localStorage.getItem("r_ord");
        if (stored) {
            try {
                const parsed = decryptData<RepairOrder>(stored)
                setOrder(parsed);
            } catch (e) {
                console.error("Failed to parse order from localStorage", e);
            }
        }
    }, []);

    const handleCitySelect = (city: Location) => {
        localStorage.setItem("r_ci", btoa(JSON.stringify(city.name)));
        setSelectedCity(city);
        if (order) {
            router.push(`/repair/repair-product-inspection?q_id=${order["repair_prod_slug"]}`);
        }
        else {
            router.push(`/`);
        }

    };

    return (
        <div className='select-locaton-container'>
            <div className="inner-select-locaton-container">
                <div className="location-header">
                    <span>Choose your city</span>
                </div>
                <div className="location-body">
                    {results != undefined && results.length > 1 && (
                        results.map((city: Location) => (
                            <div key={city.id} className={`cities-container ${selectedCity === city ? "selected" : ""}`} onClick={() => handleCitySelect(city)}>
                                <div className="image-container">
                                    <Image
                                        src={city.image}
                                        alt="Phone images"
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                    />
                                </div>
                                <div className="phone-brand-container">
                                    <div className="brand-name-container">
                                        <span>{city.name}</span>
                                    </div>
                                </div>
                            </div>
                        )
                        )
                    )}

                </div>

            </div>
            {/* <div className="city-is-not-mentioned flex items-center gap-2">
                <input type='checkbox' onChange={() => setIsChecked(!isChecked)}></input>
                <span>Click checkbox if your city is not mentioned above to evaluate your product price</span>
            </div>
            <div className="continue-button-container">
                <button disabled={!isContinueEnabled} className={isContinueEnabled ? "enabled" : "disabled"} onClick={productDetailPage}>Continue</button>
            </div> */}

        </div>
    )
}
