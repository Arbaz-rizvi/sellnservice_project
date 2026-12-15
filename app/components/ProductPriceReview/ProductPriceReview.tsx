'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import './productpricereview.scss'
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { getUserOrdersDetailAction } from '@/app/api/order/orders';
import { UpdatePickupOrder } from '@/app/states/orderState';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeadset, faIndianRupeeSign, faLock, faMotorcycle, faShieldHalved, faTrash, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';


interface ProductPriceReviewProps {
    orderId: string;
}


export const ProductPriceReview = ({ orderId }: ProductPriceReviewProps) => {

    const { data: session } = useSession();
    const router = useRouter();

    const [orderDetail, setOrderDetail] = useState<UpdatePickupOrder | null>(null)
    const [isChecked, setIsChecked] = useState(false);

    console.log("order details", orderDetail)

    useEffect(() => {
        const fetchOrderDetails = async () => {
            if (!session) return;

            try {
                const orderResponse = await getUserOrdersDetailAction(
                    session.accessToken,
                    orderId
                );

                if (orderResponse.order_details) {
                    setOrderDetail(orderResponse.order_details);
                } else {
                    console.log("Something went wrong");
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchOrderDetails();
    }, [session, orderId]);


    return (
        <div className="full-page-container">
            <div className="product-price-review-container">
                {
                    orderDetail && (
                        <div className="inner-price-review-container">


                            <div className="review-body-container">
                                <div className="review-image-container">
                                    <Image
                                        src={orderDetail.prod_image}
                                        alt={orderDetail.prod_image}
                                        width={300}
                                        height={300}
                                        className="review-image"
                                    />
                                </div>
                                {orderDetail && orderDetail.auto_evaluated_price > 0 ? (
                                    <div className="review-info-container">
                                        <div className="product-review-name-container">
                                            <h4>{orderDetail.product}</h4>
                                            <span>{orderDetail.variant}</span>
                                        </div>
                                        <div className="review-price-container">
                                            <p>Selling Price</p>
                                            <h4>₹{orderDetail.auto_evaluated_price}</h4>
                                        </div>
                                        <div className="review-disclaimer-container">
                                            <p><b>Disclaimer:</b> Our quoted value is based on the details you&apos;ve shared. If any defects are found after physical inspection, the final value is subjected to change.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="review-info-container">
                                        <div className="product-review-name-container">
                                            <h4>{orderDetail.product}</h4>
                                            <span>{orderDetail.variant}</span>
                                        </div>
                                        <div className="review-price-container">
                                            <p>Your Device Have</p>
                                            <h4 className="multiple-issues">Multiple Issues Detected</h4>
                                        </div>
                                        <div className="review-disclaimer-container">
                                            <p>Your device inspection identified several hardware or functional issues. Because of this, the payout cannot be finalized automatically.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            {orderDetail && orderDetail.auto_evaluated_price > 1 ? (
                                <div className="review-disclaimer-container-2" style={{ borderLeft: "5px solid #0095ac" }}>
                                    <p><b>Disclaimer:</b> Our quoted value is based on the details you&apos;ve shared. If any defects are found after physical inspection, the final value is subjected to change.</p>
                                </div>
                            ) : (
                                <div className="review-disclaimer-container-2" style={{ borderLeft: "5px solid red" }}>
                                    <p>Your device inspection identified several hardware or functional issues. Because of this, the payout cannot be finalized automatically.</p>
                                </div>
                            )}
                            {orderDetail && orderDetail.auto_evaluated_price > 0 ? (
                                <div className="review-nav-container">
                                    <h2 className="title">Offered Price</h2>

                                    <div className="price-row">
                                        <span>Evaluated Price</span>
                                        <strong>₹{orderDetail.auto_evaluated_price}</strong>
                                    </div>

                                    <div className="price-row">
                                        <span>Pickup Charges</span>
                                        <strong>₹0.00</strong>
                                    </div>

                                    <div className="price-row">
                                        <span>Processing Fee</span>
                                        <strong>₹0.00</strong>
                                    </div>

                                    <hr />

                                    <div className="total-section">
                                        <p>Total Amount</p>
                                        <h1>₹{orderDetail.auto_evaluated_price}</h1>
                                    </div>


                                    <hr />

                                    <label className="terms">
                                        <input
                                            checked={isChecked}
                                            onChange={(e) => {
                                                setIsChecked(e.target.checked);
                                            }}
                                            type="checkbox"
                                        />
                                        <span>
                                            I agree to the <Link href="/terms-conditions">Terms & Conditions</Link>
                                        </span>
                                    </label>

                                    <button
                                        disabled={!isChecked}
                                        onClick={() => router.push(`/confirm-order/${orderId}`)}
                                        className="sell-btn"
                                    >
                                        Sell Now
                                    </button>
                                </div>
                            ) :
                                (
                                    <div className="issues-disclaimer">
                                        <div className="multipal-issue-container">
                                            <div className="alert-container">
                                                <FontAwesomeIcon icon={faTriangleExclamation} className="icon" />
                                            </div>
                                            <div className="alert-text-container">
                                                <h3>Multiple Issues Detected</h3>
                                                <p>Your device inspection identified several hardware or
                                                    functional issues. Because of this, the payout cannot be
                                                    finalized automatically.</p>
                                            </div>
                                        </div>
                                        {/* <div className="alert-defects">
                                    <div className="issue-text">
                                        <span><FontAwesomeIcon icon={faCircleXmark} className="icon" />Device condition does not match selected details</span>
                                    </div>
                                    <div className="issue-text">
                                        <span><FontAwesomeIcon icon={faCircleXmark} className="icon" />Further manual verification required</span>
                                    </div>
                                </div> */}

                                        <div className="issue-support-container">
                                            <div className="need-help-icon-container">
                                                <FontAwesomeIcon icon={faHeadset} className="icon" />
                                            </div>
                                            <div className="need-help-text">
                                                <h3>Support</h3>
                                                <p>Our support team is here to assist you with the next steps.</p>
                                                <h4>Contact Support</h4>
                                            </div>
                                        </div>
                                        <div className="secure-and-safe">
                                            <div className="icon-container">
                                                <FontAwesomeIcon icon={faShieldHalved} className="icon" />
                                            </div>
                                            <div className="secure-and-safe-text">
                                                <h2>Secure & Safe</h2>
                                                <p>Your data is protected and will only be used to help resolve this issue.</p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        </div>

                    )
                }
            </div>

            {orderDetail && (
                <div className="review-steps-container">
                    <div className="step-item">
                        <div className="icon-box">
                            <FontAwesomeIcon icon={faLock} />
                        </div>

                        <div className="step-content">
                            <h3>100% Secure Payments</h3>
                        </div>
                    </div>

                    <div className="step-item">
                        <div className="icon-box">
                            <FontAwesomeIcon icon={faIndianRupeeSign} />
                        </div>

                        <div className="step-content">
                            <h3>Best Price Guarantee</h3>
                        </div>
                    </div>

                    <div className="step-item">
                        <div className="icon-box">
                            <FontAwesomeIcon icon={faMotorcycle} />
                        </div>

                        <div className="step-content">
                            <h3>Free Doorstep Pickup</h3>
                        </div>
                    </div>

                    <div className="step-item">
                        <div className="icon-box">
                            <FontAwesomeIcon icon={faTrash} />
                        </div>

                        <div className="step-content">
                            <h3>Data Erasure Support</h3>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}