import React, { Dispatch, SetStateAction } from 'react'
import "./repairselectcities.scss"
import Image from "next/image";
import { Location } from '@/app/states/questionnaireState';

type SellSelectCitiesProps = {
    onNext: () => void;
    setSelectedCity: Dispatch<SetStateAction<string | null>>;
    results: Location[] | undefined;
}

export const ReapirSelectCities = ({ onNext, setSelectedCity, results }: SellSelectCitiesProps) => {

    return (
        <>
            <div className='repair-select-cities-header'>
                <h2>Select Your City</h2>
                <p>Choose your city and explore more</p>
            </div>
            <div className="sell-select-cities-body">
                {results != undefined && results.length > 1 && (
                    results.map((city: Location) => (
                        <div
                            key={city.id}
                            onClick={() => {
                            setSelectedCity(city.name);
                            onNext();
                            }}
                            className="location-card">
                            <div
                                className="location-image-container">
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
                    )
                    )
                )}
            </div>
        </>
    )
}