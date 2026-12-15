'use client'

import React, { useEffect, useRef, useState } from 'react'
import "./customersupport.scss";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment, faHeadset, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';

export const CustomerSupport = () => {
    const [isOpen, setIsOpen] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const phoneNumber = "+919810314831";
    const whatsappMessage = "Hi, I need help with your service";

    return (
        <>
            <div ref={wrapperRef} className={`customer-support-wrapper ${isOpen ? "open" : ""}`}>
                <a
                    href={`https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    aria-label="Chat with customer support on WhatsApp"
                    rel="noopener noreferrer"
                >
                    <div className="support-item item-1">
                        <FontAwesomeIcon icon={faWhatsapp} fontSize="22px" color="white" />
                        <p>WhatsApp</p>
                    </div>
                </a>

                <Link href={`/report-form`} className="support-item item-2">
                    <FontAwesomeIcon icon={faComment} fontSize="22px" color="white" />
                    <p>Feedback</p>
                </Link>

                <div
                    className="customer-support-container"
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    <FontAwesomeIcon icon={faHeadset} fontSize="22px" color="white" />
                </div>
            </div>

            <div className="phone">
                <a href={`tel:${phoneNumber}`}>
                    <FontAwesomeIcon icon={faPhone} fontSize="25px" color="white" />
                </a>
            </div>
        </>
    )
}