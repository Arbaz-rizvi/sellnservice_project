import React from 'react'
import "./userorderlists.scss"
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { UserOrderList } from '@/app/states/orderState';
import Link from 'next/link';

interface UserOrderProps {
    // session: Session | null;
    orders: UserOrderList[] | [];
    openCancelOrderModal: (id: string) => void;
}

export const UserOrderLists = ({ orders, openCancelOrderModal }: UserOrderProps) => {


    const handlerCancelOrder = (orderId: string) => {
        openCancelOrderModal(orderId);

    }

    return (
        <div className='user-order-container'>
            {orders && orders.length > 0 ? (
                orders.map((order: UserOrderList) => (
                    <div
                        key={order.id}
                        className="order-card">

                        <div className="order-info-container">
                            <div className="image-container">
                                <Image
                                    src={order.prod_image}
                                    alt="Phone images"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                />
                            </div>

                            <div className="product-details">
                                <p>{order.status}</p>
                                <h3>{order.product}</h3>
                                <span>{order.id}</span>
                            </div>
                        </div>
                        <div className="not-scheduled-container">
                            <p><FontAwesomeIcon icon={faClock} className="icon" />
                                {order.schedualed_date !== null
                                    ? order.schedualed_date
                                    : "Not Updated"}
                            </p>
                        </div>
                        <div className="buttons-container">
                            <Link href={`/order-details/${order.id}`}>
                                <button>View Details</button>
                            </Link>

                            <Link href={`/order-update/${order.id}`}>
                                <button>Reschedule</button>
                            </Link>
                        </div>
                        {order.status === "Cancelled" &&
                            <div className='cancelled-button'>
                                <button disabled>Cancelled</button>
                            </div>

                        }
                       {["Un Finished", "Assigned", "In Progress"].includes(order.status) && (
                            <div className='cancel-button'>
                                <button onClick={() => handlerCancelOrder(order.id)}>
                                    Cancel Order
                                </button>
                            </div>
                        )}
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