"use client"

import React, { useRef, useState } from 'react'
import "./myprofile.scss"
import { NewuserProfileDetails } from '../NewuserProfileDetails/NewuserProfileDetails'
import { UserOrderDetails } from '../UserOrderDetails/UserOrderDetails'
import { UserOrderHistory } from '../UserOrderHistory/UserOrderHistory'
import { UserOrderList, UserRepairOrderList } from '@/app/states/orderState'
import { ProfileSettings } from '../ProfileSettings/ProfileSettings'
import Link from 'next/link'

interface UserOrderProps {
    // session: Session | null;
    orders: UserOrderList[] | [];
    repair_orders: UserRepairOrderList[] | []
}

export const MyProfile = ({ orders, repair_orders }: UserOrderProps) => {
    const [activeTab, setActiveTab] = useState("overview");

    const overviewRef = useRef<HTMLDivElement | null>(null);
    const historyRef = useRef<HTMLDivElement | null>(null);
    const settingsRef = useRef<HTMLDivElement | null>(null);

    const scrollToSection = (section: string) => {

        if (window.innerWidth > 768) return;

        if (section === "overview") {
            overviewRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        }

        if (section === "history") {
            historyRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        }

        if (section === "settings") {
            settingsRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        }
    };
    return (
        <div className='my-profile-container'>
            <div className="inner-my-profile-container">
                <div className="my-profile-navigation">
                    <NewuserProfileDetails scrollToSection={scrollToSection} setActiveTab={setActiveTab} activeTab={activeTab} />
                </div>
                <div className="my-profile-Body">
                    <div className='dashboard-container'>
                        <div className="dashboard-text-container">
                            <h3>Dashboard</h3>
                            <p>Manage and track ypur device in real time</p>
                        </div>
                        <div className="button-container">

                            <Link
                                href="sell-phones">
                                <button>+ New Valuation</button>
                            </Link>
                        </div>
                    </div>
                    <div>

                        <div ref={overviewRef}>
                            {activeTab === "overview" && (
                                <UserOrderDetails
                                    orders={orders}
                                    repair_orders={repair_orders}
                                />
                            )}
                        </div>

                        <div ref={historyRef}>
                            {activeTab === "history" && (
                                <UserOrderHistory
                                    orders={orders}
                                    repair_orders={repair_orders}
                                />
                            )}
                        </div>

                        <div ref={settingsRef}>
                            {activeTab === "settings" && (
                                <ProfileSettings />
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}