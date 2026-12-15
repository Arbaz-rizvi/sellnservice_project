"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import "./cookiesbanner.scss";
import Cookies from 'js-cookie';

export const CookieBanner = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = Cookies.get("cookieConsent");
        if (!consent) setVisible(true);

    }, []);

    const handleAccept = () => {
        Cookies.set("cookieConsent", "true", { expires: 365 });
        setVisible(false);
    };


    if (!visible) return null;
    return (
        <div className='cookie-container'>
            <div className="cookie-header">
                <div className="cookie-image-container">
                    <Image
                        src="/images/cookie.webp"
                        alt="Cookies"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                        className="service-image"
                    />
                </div>
            </div>
            <div className="content-container">
                <p>By clicking “Accept all cookies”, you agree SellNService
                    can store cookies on your device and disclose
                    information in accordance with our Cookies Policy.</p>
            </div>

            <div className="cookie-button-container">
                <div className="accept-all-cookie-container">
                    <button onClick={handleAccept}>Accept all cookies</button>

                </div>
                <div className="necessery-coookie-only-container">
                    <button onClick={handleAccept}>Necessary cookies only</button>
                </div>

            </div>
        </div>
    )
}
