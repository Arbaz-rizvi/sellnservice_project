import React, { Dispatch, SetStateAction } from 'react'
import "./sellselectcities.scss"
import Image from "next/image";
import { Location, LocationState } from '@/app/states/questionnaireState';

type SellSelectCitiesProps = {
    cities: LocationState | undefined;
    setEnhancedPrice: Dispatch<SetStateAction<number | null>>;
    onCitySelect: () => void;
}


export const SellSelectCities = ({ cities, setEnhancedPrice, onCitySelect }: SellSelectCitiesProps) => {

    const handlePriceUpdate = (city: Location) => {

        localStorage.setItem("city", JSON.stringify(city.name));

        setEnhancedPrice((prevPrice) => {
            const percentageAmount = (prevPrice! * city.weightage) / 100;

            const newPrice = city.add
                ? prevPrice! + percentageAmount
                : prevPrice! - percentageAmount;

            return newPrice;
        });

    };

    return (
        <>
            <div className='sell-select-cities-container'>
                <div className='sell-select-cities-header'>
                    <h2>Select Your City</h2>
                    <p>Choose your city and explore more</p>
                </div>
                <div className="sell-select-cities-body">
                    {cities && cities.results && cities.results.length > 0 && (
                        cities.results.map((city: Location) => (
                            <div key={city.id} className="location-card" onClick={() => {
                                handlePriceUpdate(city);
                                onCitySelect();
                            }}>
                                <div className="location-image-container">
                                    <Image
                                        src={city.image}
                                        alt="accessories"
                                        fill
                                        loading="lazy"
                                    />
                                </div>
                                <div className="city-name-container">
                                    <span>{city.name}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    )
}