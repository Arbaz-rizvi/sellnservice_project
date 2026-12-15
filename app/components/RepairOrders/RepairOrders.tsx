import React from 'react'
import "./repairorders.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons'
import { UserRepairOrderList } from '@/app/states/orderState'
import Link from 'next/link'

interface UserOrderProps {
    repair_orders: UserRepairOrderList[] | []
}

export const RepairOrders = ({ repair_orders }: UserOrderProps) => {
    return (
        <div className='repair-order-container'>
            {repair_orders.length > 0 ? (
                repair_orders?.slice(0, 4).map((order: UserRepairOrderList) => (


                    <div
                        key={order.id}
                        className="repair-cards">
                        <div className="repair-detail-container">
                            <div className="image-container">
                                <FontAwesomeIcon icon={faScrewdriverWrench} className="icon" />
                            </div>
                            <div className="detail-container">
                                <span>{order.status}</span>
                                <h3>{order.repair_product}</h3>
                                <p>Repair #C83F1A</p>
                            </div>
                        </div>

                        <div className="repair-date-container">
                            <p><FontAwesomeIcon icon={faClock} className="icon" />
                                {order.schedualed_date !== null
                                    ? order.schedualed_date
                                    : "Not Updated"}
                            </p>
                        </div>
                        <div className="repair-button-container">
                            <Link href={`/repair-order-details/${order.id}`}>
                                <button>View Details</button>
                            </Link>
                            <Link href={`/repair-update-order/${order.id}`}>
                                <button>Reschedule</button>
                            </Link>
                        </div>
                    </div>
                ))
            ) : (
                <div className="empty-repair-orders">
                    <div className="empty-repair-orders__badge">
                        <i className="fa-solid fa-screwdriver-wrench"></i>
                        <span>Repair Orders</span>
                    </div>

                    <div className="empty-repair-orders__icon">
                        <FontAwesomeIcon className="empty-repair-orders__icon-svg"
                            icon={faScrewdriverWrench} />
                    </div>

                    <h3>No Repair Orders Yet</h3>

                    <p>
                        You don&apos;t have any repair orders at the moment.
                        When a repair request is created, it will appear here.
                    </p>
                </div>
            )}
        </div>
    )
}