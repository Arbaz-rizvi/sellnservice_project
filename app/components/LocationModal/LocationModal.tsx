"use client"
import { Dialog, DialogBody } from '@material-tailwind/react'
// import React, { useCallback, useEffect, useState } from 'react'
import Image from 'next/image';
import "./locationmodal.scss";
// import { getCitiesAction } from '@/app/api/cities/cities';
import { Location } from '@/app/states/questionnaireState';
import { useEffect } from 'react';

interface LocationModalProps {
    isOpen: boolean,
    closeModal: () => void
    selectedCity: Location | null,
    setSelectedCity: (city: Location) => void,
    cities: Location[]
}

export const LocationModal = ({ isOpen, closeModal, selectedCity, cities, setSelectedCity }: LocationModalProps) => {

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                const modal = document.querySelector(".location-custom-dialog");
                if (modal) modal.scrollTop = 0;
            }, 50);
        }
    }, [isOpen])
    
    return (
        <> 
            {isOpen && (

                <Dialog
                    placeholder="true"
                    className="location-custom-dialog"
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}
                    open={isOpen}
                    handler={closeModal}
                    animate={{
                        mount: { scale: 1, y: 0 },
                        unmount: { scale: 0.9, y: -100 },
                    }}>

                    <button className="close-modal-btn" onClick={closeModal}>
                    ✕
                    </button>

                    <DialogBody
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}>

                        <div className='select-locaton-container'>
                            <div className="inner-select-locaton-container">
                                <div className="location-header">
                                    <span>Choose your city</span>
                                </div>
                                <div className="location-body">
                                    {cities != undefined && cities.length > 1 && (
                                        cities.map((city: Location) => (
                                            <div key={city.id} className={`cities-container ${selectedCity === city ? "selected" : ""}`} onClick={() => {setSelectedCity(city); closeModal();}}>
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
                        </div>
                    </DialogBody>
                    {/* <DialogFooter
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                        className="footer-containe">
                        
                        <Button
                            placeholder="true"
                            onPointerEnterCapture={() => { }}
                            onPointerLeaveCapture={() => { }}
                            onClick={closeModal}
                            className="close-btn">
                            <span >Close</span>
                        </Button>
                    </DialogFooter> */}
                </Dialog>
            )}
        </>
    )
}
