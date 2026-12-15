import React from 'react'
import "./userorderoverview.scss"
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faClock, faEllipsis } from "@fortawesome/free-solid-svg-icons";
import { UserOrderList } from '@/app/states/orderState';
import Link from 'next/link';

interface UserOrderProps {
    // session: Session | null;
    orders: UserOrderList[] | [];
    openCancelOrderModal: (id: string) => void;
}

export const UserOrderOverview = ({ orders, openCancelOrderModal }: UserOrderProps) => {


    const handlerCancelOrder = (orderId: string) => {
        openCancelOrderModal(orderId);

    }

    return (
        <div className='user-order-container'>
           {orders && orders.length > 0 ? (
                   orders.slice(0, 4).map((order: UserOrderList) => (
                    <div
                        key={order.id}
                        className="orders-cards">

                        <div className="image-and-name-container">
                            <div className="image-container">
                                <Image
                                    src={order.prod_image}
                                    alt="iamgess"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                />
                            </div>
                            <div className="name-container">
                                <p>{order.status}</p>
                                <h3>{order.product}</h3>
                                <span>{order.id}</span>
                                <h4>
                                    <FontAwesomeIcon icon={faClock} className="icon" />
                                    {order.schedualed_date !== null
                                        ? order.schedualed_date
                                        : "Not Updated"}
                                </h4>
                            </div>
                        </div>
                        <div className="buttons-container">
                            <Link href={`/order-update/${order.id}`}>
                                <button><FontAwesomeIcon icon={faCalendarDays} className="icon1" />Reschedule</button>
                            </Link>
                            {/* <button className="ellipsis-button"><FontAwesomeIcon icon={faEllipsis} className="icon" /></button> */}


                            <div className="dropdown-wrapper">

                                <button className="ellipsis-button">
                                    <FontAwesomeIcon icon={faEllipsis} className="icon" />
                                </button>
                                <div className="dropdown-menu">
                                    <Link href={`/order-details/${order.id}`}>
                                        <button className="dropdown-item">View Details</button>
                                    </Link>

                                    {order.status === "Cancelled" &&
                                        <button className='cancelled-button' disabled> Cancelled</button>
                                    }

                                    {["Un Finished", "Assigned", "In Progress"].includes(order.status) &&(
                                        <button
                                            onClick={() => handlerCancelOrder(order.id)}
                                            className="dropdown-item delete">Cancel Order</button>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div>
                    <p>No orders found.</p>
                </div>
            )}
        </div>
    )
}