import React from 'react'
import "./trackorder.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faCircleQuestion, faComment } from '@fortawesome/free-solid-svg-icons';


export const TrackOrder = () => {
    return (
        <div className="track-order-container">
            <div className="inner-track-order-container">
                <div className="track-order-header">
                    <h3>Track Your Order</h3>
                    <p>Enter your details below to see the real-time
                        status of your device buyback <br />or repair journey.
                        We value your trust and keep you updated every step
                        of  <br /> the way.</p>
                </div>
                <div className="order-track-body">
                    <div className="track-status-container">
                        <div className="track-card">
                            <h2>Search Details</h2>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>ORDER ID</label>
                                    <input type="text" placeholder="Enter Your Order ID" />
                                </div>

                                <div className="form-group">
                                    <label>EMAIL ADDRESS</label>
                                    <input type="email" placeholder="Enter Your Email Address" />
                                </div>
                            </div>

                            <button className="track-btn">Track Status</button>
                        </div>
                    </div>

                    <div className="track-order-navigaution">

                        <div className="order-summary-card">
                            <div className="card-header">
                                <h4>ORDER SUMMARY</h4>
                                <div className="icon-box">
                                    <FontAwesomeIcon icon={faBox} className="icon" />
                                </div>
                            </div>

                            <p className="summary-text">
                                Enter your Order ID or Email to view order details
                            </p>
                        </div>

                        <div className="assistance-card">
                            <h3>Need Assistance?</h3>
                            <p>
                                Our concierge team is available 24/7 to help with any
                                questions regarding your gadget service.
                            </p>

                            <div className="action-btn">
                                <span>
                                    <FontAwesomeIcon icon={faComment} className="icon" />

                                </span>
                                <p>Chat with Support</p>
                                <span className="arrow">→</span>
                            </div>

                            <div className="action-btn">
                                <span>
                                    <FontAwesomeIcon icon={faCircleQuestion} className="icon" />

                                </span>
                                <p>Browse FAQs</p>
                                <span className="arrow">→</span>
                            </div>
                        </div>

                    </div>                </div>
            </div>
        </div>
    )
}