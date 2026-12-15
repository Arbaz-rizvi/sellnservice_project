"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./productpricereviewstaff.scss";
import Image from "next/image";
import {
    faBolt,
    faHeadset,
    faIndianRupeeSign,
    faLock,
    faMotorcycle,
    faShieldHalved,
    faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface StaffEvaluation {
    final_price: number;
    product: string;
    variant: string;
    prod_image: string;
    message: string;
}

export const ProductPriceReviewStaff = () => {
    const router = useRouter();

    const [data, setData] = useState<StaffEvaluation | null>(null);

    useEffect(() => {
        const preview = sessionStorage.getItem("pricePreview");

        if (!preview) {
            router.back();
            return;
        }

        setData(JSON.parse(preview));
    }, [router]);

    if (!data) return null;

    const hasPrice = data.final_price > 0;

    return (
        <div className="full-page-container">
            <div className="product-price-review-container">
                <div className="inner-price-review-container">
                    <div className="review-body-container">
                        <div className="review-image-container">
                            <Image
                                src={data.prod_image}
                                alt={data.product}
                                width={300}
                                height={300}
                                className="review-image"
                            />
                        </div>

                        {hasPrice ? (
                            <div className="review-info-container">
                                <div className="product-review-name-container">
                                    <h3>{data.product}</h3>
                                    <span>{data.variant}</span>
                                </div>

                                <div className="review-price-container">
                                    <p>Selling Price</p>
                                    <h4>₹{data.final_price}</h4>
                                </div>

                                <div className="review-disclaimer-container">
                                    <p>
                                        <b>Disclaimer:</b> Our quoted value is based
                                            on the details you&apos;ve shared. If any defects
                                        are found after physical inspection, the final
                                        value is subjected to change.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="review-info-container">
                                <div className="product-review-name-container">
                                    <h3>{data.product}</h3>
                                    <span>{data.variant}</span>
                                </div>

                                <div className="review-price-container">
                                    <p>Selling Price</p>
                                    <h4 className="multiple-issues">
                                        Multiple Issues Detected
                                    </h4>
                                </div>

                                <div className="review-disclaimer-container">
                                    <p>
                                        Your device inspection identified several
                                        hardware or functional issues. Because of
                                        this, the payout cannot be finalized
                                        automatically.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {hasPrice ? (
                        <div className="review-nav-container">
                            <h2 className="title">Offered Price</h2>

                            <div className="price-row">
                                <span>Evaluated Price</span>
                                <strong>₹{data.final_price}</strong>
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
                                <h1>₹{data.final_price}</h1>
                            </div>
                        </div>
                    ) : (
                        <div className="issues-disclaimer">
                            <div className="multipal-issue-container">
                                <div className="alert-container">
                                    <FontAwesomeIcon
                                        icon={faTriangleExclamation}
                                        className="icon"
                                    />
                                </div>

                                <div className="alert-text-container">
                                    <h3>Multiple Issues Detected</h3>
                                    <p>
                                        Your device inspection identified several
                                        hardware or functional issues. Because of
                                        this, the payout cannot be finalized
                                        automatically.
                                    </p>
                                </div>
                            </div>

                            <div className="issue-support-container">
                                <div className="need-help-icon-container">
                                    <FontAwesomeIcon
                                        icon={faHeadset}
                                        className="icon"
                                    />
                                </div>

                                <div className="need-help-text">
                                    <h3>Support</h3>
                                    <p>
                                        Our support team is here to assist you
                                        with the next steps.
                                    </p>
                                    <h4>Contact Support</h4>
                                </div>
                            </div>

                            <div className="secure-and-safe">
                                <div className="icon-container">
                                    <FontAwesomeIcon
                                        icon={faShieldHalved}
                                        className="icon"
                                    />
                                </div>

                                <div className="secure-and-safe-text">
                                    <h2>Secure & Safe</h2>
                                    <p>
                                        Your data is protected and will only be
                                        used to help resolve this issue.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="review-steps-container">
                <div className="step-item">
                    <div className="icon-box">
                        <FontAwesomeIcon icon={faLock} />
                    </div>

                    <div className="step-content">
                        <h3>100% Safe & Secure</h3>
                        <p>Secure transactions</p>
                    </div>
                </div>

                <div className="step-item">
                    <div className="icon-box">
                        <FontAwesomeIcon icon={faIndianRupeeSign} />
                    </div>

                    <div className="step-content">
                        <h3>Best Price Guarantee</h3>
                        <p>Get the best value</p>
                    </div>
                </div>

                <div className="step-item">
                    <div className="icon-box">
                        <FontAwesomeIcon icon={faMotorcycle} />
                    </div>

                    <div className="step-content">
                        <h3>Free Pickup</h3>
                        <p>At your doorstep</p>
                    </div>
                </div>

                <div className="step-item">
                    <div className="icon-box">
                        <FontAwesomeIcon icon={faBolt} />
                    </div>

                    <div className="step-content">
                        <h3>Fast Payment</h3>
                        <p>Quick & easy payment</p>
                    </div>
                </div>
            </div>
        </div>
    );
};