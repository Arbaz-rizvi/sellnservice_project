"use client"
import React from 'react'
import "./newuserprofiledetails.scss"
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHistory, faScrewdriverWrench, faSignOut, faTable } from "@fortawesome/free-solid-svg-icons";
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';

interface NewuserProfileDetailsProps {
    setActiveTab: (tab: string) => void;
    activeTab: string;
    scrollToSection: (section: string) => void;
}

export const NewuserProfileDetails = ({ setActiveTab, activeTab, scrollToSection }: NewuserProfileDetailsProps) => {
    const { data: session } = useSession();

    return (
        <div className='new-user-profile-details-container'>
            <div className="profile-container">
                <div className="profile-wrapper">
                    <div className="profile-image-container">
                        <Image
                            src={session?.user.image || "/images/avatar7.png"}
                            alt="Phone images"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                        />
                    </div>

                    {/* <div className="profile-badge">
                        Platinum Member
                    </div> */}
                </div>
                <h2>{session?.user.name}</h2>
                <p>{session?.user.email}</p>
                <p>{session?.user.phone_number}</p>
            </div>

            <div className="profile-details-container">
                <button
                    className={activeTab === "overview" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("overview");

                        setTimeout(() => {
                            scrollToSection("overview");
                        }, 100);
                    }}
                >
                    <FontAwesomeIcon icon={faTable} className="icon" /> Overview
                </button>

                <button
                    className={activeTab === "history" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("history");

                        setTimeout(() => {
                            scrollToSection("history");
                        }, 100);
                    }}
                >
                    <FontAwesomeIcon icon={faHistory} className="icon" /> Order History
                </button>

                <button
                    className={activeTab === "settings" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("settings");

                        setTimeout(() => {
                            scrollToSection("settings");
                        }, 100);
                    }}
                >
                    <FontAwesomeIcon icon={faScrewdriverWrench} className="icon" /> Settings
                </button>

                <button onClick={() => signOut({ callbackUrl: "/" })} style={{ color: "red" }}>
                    <FontAwesomeIcon icon={faSignOut} className="icon" /> Sign out
                </button>
            </div>

            <div className="need-help-container">
                <h3>Support</h3>
                <p>Our concierage experts are available 24/7</p>
                <Link href="/contact-us">
                    <button>Chat with Support </button>
                </Link>

            </div>
        </div>
    )
}