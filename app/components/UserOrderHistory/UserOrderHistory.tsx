"use client"

import React, { useState } from 'react'
import "./userorderhistory.scss"
// import { UserOrderLists } from '../UserOrderList/UserOrderLists'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons'
import { UserOrderList, UserRepairOrderList } from '@/app/states/orderState'
import { UserOrderLists2 } from '../UserOrderList/UserOrderLists2'
import { RepairOrderList } from '../RepairOrderList/RepairOrderList'

interface UserOrderProps {
    // session: Session | null;
    orders: UserOrderList[] | [];
    repair_orders: UserRepairOrderList[] | []
}

export const UserOrderHistory = ({ orders, repair_orders }: UserOrderProps) => {
    const [activeTab, setActiveTab] = useState<"sell" | "repair">("sell");
    const [isCancelOrderModal, setIsCancelOrderModal] = useState<boolean>(false);
    const [, setOrderId] = useState<string>("");

    const toggleCancelOrderModal = (id: string) => {
        setOrderId(id);
        setIsCancelOrderModal(!isCancelOrderModal);
    }
    return (
        <>
            <div className="sell-and-repair-button-container">
                <button onClick={() => setActiveTab("sell")} className={activeTab === "sell" ? "active" : ""}>
                    <FontAwesomeIcon icon={faBox} className="icon" /> Sell Orders
                </button>
                <button onClick={() => setActiveTab("repair")} className={activeTab === "repair" ? "active" : ""}>
                    <FontAwesomeIcon icon={faScrewdriverWrench} className="icon" /> Repair Orders
                </button>
            </div>
            <div className='order-history-container'>
                {activeTab === "sell" && <UserOrderLists2 orders={orders} openCancelOrderModal={toggleCancelOrderModal} />}
                {activeTab === "repair" && <RepairOrderList repair_orders={repair_orders} />}
            </div>
        </>


    )
}