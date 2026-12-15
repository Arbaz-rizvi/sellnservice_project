import React from 'react'
import './repairservice.scss';
import Image from 'next/image';

export const RepairService = () => {
    return (
        <div className="full-page-container">
            <div className="repair-service-container">
                <div className="inner-repair-service-container">
                    <div className="repair-body-container">
                        <div className="repair-device-info-container">
                            <div className="repair-device-image">
                                <Image
                                    src="/images/iphone-16-pro-max.webp"
                                    alt="iPhone 16 Pro Max"
                                    width={140}
                                    height={140}
                                    priority
                                    className="repair-device-image"
                                />
                            </div>
                            <div className="repair-device-content">
                                <div className="breadcrumb">
                                    Devices <span>›</span> iPhone <span>›</span><strong>17 Pro Max</strong>
                                </div>
                                <h1>iPhone 17 Pro Max</h1>
                                <p>Select the issues you&apos;re experiencing with your device. Our certified
                                    technicians use only premium parts for iPhone 17 Pro Max repairs.</p>
                            </div>
                        </div>


                        <div className="repair-card-container">

                            <div className="repair-card">
                                <div className="card-decoration">
                                    <span className="yellow-line"></span>
                                    <span className="blue-line"></span>
                                    <div className="dot-pattern">
                                        {[...Array(12)].map((_, i) => (
                                            <span key={i}></span>
                                        ))}
                                    </div>
                                </div>
                                <div className="repair-card-content">
                                    <div className="repair-icon">
                                        📱
                                    </div>
                                    <div className="repair-info">
                                        <h3>Screen Repair</h3>
                                        <div className="repair-card-footer">
                                            <h2>₹49,999</h2>
                                            <button>
                                                <span>+</span>
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>






                    <div className="repair-nav-container">
                        <div className="repair-summary-card">
                            <div className="repair-summary-header">
                                <h2>Repair Summary</h2>
                            </div>
                            <div className="repair-summary-body">
                                <div className="repair-summary-info">
                                    <div className="repair-summary-number">
                                        <span>1</span>
                                    </div>
                                    <div className="repair-summary-title">
                                        Screen Repair
                                    </div>
                                    <div className="repair-summary-price">
                                        <span className="new-price">₹4,999</span>
                                    </div>
                                </div>
                                <div className="repair-summary-info">
                                    <div className="repair-summary-number">
                                        <span>2</span>
                                    </div>
                                    <div className="repair-summary-title">
                                        Screen Repair
                                    </div>
                                    <div className="repair-summary-price">
                                        <span className="new-price">₹4,999</span>
                                    </div>
                                </div>
                                <div className="repair-summary-info">
                                    <div className="repair-summary-number">
                                        <span>3</span>
                                    </div>
                                    <div className="repair-summary-title">
                                        Screen Repair
                                    </div>
                                    <div className="repair-summary-price">
                                        <span className="new-price">₹4,999</span>
                                    </div>
                                </div>
                                <div className="repair-total">
                                    <div>
                                        <h3>Estimated Total</h3>
                                        <span><input type="checkbox"></input>I agree to the Terms and Conditions</span>
                                    </div>
                                    <h2>₹49,999</h2>
                                </div>
                                <button className="booking-btn">
                                    Continue to Booking
                                </button>
                            </div>
                        </div>
                        <div className="repair-help-card">
                            <div>
                                <h3>Need expert advice?</h3>
                                <p>Talk to a repair specialist</p>
                            </div>
                            <div className="chat-icon">
                            </div>
                        </div>
                    </div>
                </div>
                <div className="repair-total-pticr-next-btn">
                    <div className="repair-bottom-card">
                        <div className="repair-bottom-content">
                            <div className="repair-bottom-text">
                                <h3>You&apos;re All Set</h3>
                                <p>Continue to Final Step</p>
                            </div>

                            <button className="repair-submit-btn">
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}