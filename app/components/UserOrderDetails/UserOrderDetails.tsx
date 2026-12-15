"use client"

import React, { useState } from 'react'
import "./userorderdetails.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBox, faScrewdriverWrench, } from "@fortawesome/free-solid-svg-icons";
// import { UserOrderLists } from '../UserOrderList/UserOrderLists';
import { RepairOrders } from '../RepairOrders/RepairOrders';
import { UserOrderList, UserRepairOrderList } from '@/app/states/orderState';
import { CancelOrderModal } from '../UserModal/CancelOrderModal';
import { UserOrderOverview } from '../UserOrderOverview/UserOrderOverview';

interface UserOrderProps {
    orders: UserOrderList[] | [];
    repair_orders: UserRepairOrderList[] | []
}

export const UserOrderDetails = ({ orders, repair_orders }: UserOrderProps) => {
    const [activeTab, setActiveTab] = useState<"sell" | "repair">("sell");
    const [orderId, setOrderId] = useState<string>("");

    const [isCancelOrderModal, setIsCancelOrderModal] = useState<boolean>(false);

    const toggleCancelOrderModal = (id: string) => {
        setOrderId(id);
        setIsCancelOrderModal(!isCancelOrderModal);
    }
        ;
    // const closeCancelOrderModal = () => setIsCancelOrderModal(false);

    return (
        <>
            {/* <div className="user-last-order-container">
                <div className="recent-order-container">
                    <div className="product-image-container">
                        <Image
                            src="/images/phone_image.webp"
                            alt="accessories"
                            fill
                            loading="lazy"
                        />
                    </div>
                    <div className="recent-order-details-container">
                        <div className="detail-header-text-container">
                            <p>BUYBACK ACTIVE</p>
                            <span>Order: #SNS25CFF215</span>
                        </div>

                        <h3>iPhone 16 Pro</h3>
                        <h4>Status</h4>
                        <p>Un Finished</p>

                        <button> View Logistics Deatils</button>
                    </div>
                </div>
                <div className="life-cycle-value-container">
                    <p>Lifecycle Value</p>
                    <p>121 devices</p>
                    <span>Total recycled & repaired</span>
                    <h3>₹0</h3>
                    <button>Download Tax Report</button>
                </div>
            </div> */}
            <div className="recent-order-conttainer">
                <h2>Recent Orders</h2>
                <div className="sell-and-repair-button">
                    <button onClick={() => setActiveTab("sell")} className={activeTab === "sell" ? "active" : ""}>
                        <FontAwesomeIcon icon={faBox} className="icon" />
                        Sell Orders
                    </button>
                    <button onClick={() => setActiveTab("repair")} className={activeTab === "repair" ? "active" : ""}>
                        <FontAwesomeIcon icon={faScrewdriverWrench} className="icon" />
                        Repair Orders
                    </button>
                </div>
                <div className="recent-order">
                    {activeTab === "sell" && <UserOrderOverview orders={orders} openCancelOrderModal={toggleCancelOrderModal} />}
                    {activeTab === "repair" && <RepairOrders repair_orders={repair_orders} />}
                </div>
            </div>

            <CancelOrderModal handleClose={() => setIsCancelOrderModal(false)} isModal={isCancelOrderModal} orderId={orderId} />
        </>

    )
}