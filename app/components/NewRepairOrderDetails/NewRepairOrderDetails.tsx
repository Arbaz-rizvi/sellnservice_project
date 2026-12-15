'use client'
import React, { useState } from 'react'
import "./newrepairorderdetails.scss"
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faCheck, faFile, faLocationDot, faMoneyBill, faMotorcycle, faPhone, } from '@fortawesome/free-solid-svg-icons'
import { DeviceRepairReport } from '@/app/states/orderState';
import { RepairOrderDetailPageProps } from '@/app/(screens)/repair-order-details/[repairOrderId]/page';

// type OrderDetailPageProps = {
//     order_details: DetailsOrder | undefined;
//     device_report: DeviceReport | undefined;
// };

type RepairOrderDetailProps = {
    devRes: RepairOrderDetailPageProps
};


export const NewRepairOrderDetails = ({ devRes }: RepairOrderDetailProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const { repair_device_report, repair_order_details } = devRes

    const status = repair_order_details?.status;

    const getStep = (status: string | undefined) => {
        if (status === "Assigned") return 2;
        if (status === "Completed") return 3;
        return 1; // Un Finished / default
    };

    const currentStep = getStep(status);

    return (
        <div className='new-order-details-container'>
            {repair_order_details && repair_order_details && (
                <div className="inner-new-order-details-container">
                    <div className="new-order-header-container">
                        <p><FontAwesomeIcon icon={faArrowLeft} className='icon' /> Back To My Order</p>
                        <h3>Order Details</h3>
                        {/* <span>Order ID: {orderDetails.order_details?.id}</span> */}
                    </div>
                    <div className="new-order-container">
                        <div className="body-container">
                            <div className="inner-body-container">
                                <h1>Tracking Status</h1>
                                <div className="order-detail-body">
                                    <div className="timeline">

                                        {/* Step 1 - Always completed */}
                                        <div className="timeline-item completed">
                                            <div className={`icon ${currentStep === 1 ? "blink" : ""}`}>
                                                <FontAwesomeIcon icon={faCheck} />
                                            </div>
                                            <div className="content">
                                                <h4>Order Initialised</h4>
                                                <p>Order placed</p>
                                            </div>
                                        </div>

                                        {/* Step 2 */}
                                        <div className={`timeline-item ${status === "Assigned" ? "active" :
                                            status === "Completed" ? "completed" : ""
                                            }`}>
                                            <div className={`icon ${currentStep === 2 ? "blink" : ""}`}>
                                                <FontAwesomeIcon icon={faMotorcycle} />
                                            </div>
                                            <div className="content">
                                                <h4>Order Confirmed</h4>
                                                <p>Awaiting pickup</p>

                                                {status === "Assigned" && (
                                                    <div className="status-box">
                                                        <span>CURRENT STATUS</span>
                                                        <p>
                                                            Technician is verifying your {repair_order_details.repair_product}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Step 3 */}
                                        <div className={`timeline-item ${status === "Completed" ? "active" : ""
                                            }`}>
                                            <div className={`icon ${currentStep === 3 ? "blink" : ""}`}>
                                                <FontAwesomeIcon icon={faMoneyBill} />
                                            </div>
                                            <div className="content">
                                                <h4>Order Completed</h4>
                                                <p>Pending inspection</p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            <div className="device-evaluation-and-need-help-container">
                                <div className="device-evaluation">
                                    <div
                                        className={`accordion ${isOpen ? "open" : ""}`}
                                        onClick={() => setIsOpen(!isOpen)}
                                    >
                                        <div className="accordion-header">
                                            <h3>Device Services Details</h3>
                                            <span className="icon">{isOpen ? "-" : "+"}</span>
                                        </div>

                                        <div className="accordion-body">
                                            <div className="accordion-defect-container">
                                                <div className="accordion-defect-cards">
                                                    <h4>Repair Parts</h4>
                                                    {repair_device_report && repair_device_report.repair_service.map((rep_service: DeviceRepairReport) => (
                                                        <ul key={rep_service.id}>
                                                            <li>{rep_service.name}</li>
                                                        </ul>
                                                    ))}
                                                </div>

                                                {/* <div className="accordion-defect-cards">
                                                    <h4>Belongings you have</h4>
                                                    {orderDetails.device_report?.accessories.map((access: Accessory) => (
                                                        <ul key={access.id}>
                                                            <li>{access.parent}</li>
                                                        </ul>
                                                    ))}
                                                </div>

                                                <div className="accordion-defect-cards">
                                                    <h4>Warranty</h4>
                                                    {orderDetails.device_report?.warranty.map((warr: Warranty) => (
                                                        <ul key={warr.id}>
                                                            <li>{warr.warranty}</li>
                                                        </ul>
                                                    ))}
                                                </div> */}
                                            </div>


                                        </div>
                                    </div>
                                </div>
                                <div className="need-help">
                                    <div className="help-icon-wrapper">
                                        <FontAwesomeIcon icon={faPhone} />
                                    </div>
                                    <h3>Support</h3>
                                    <p>Got questions about your order or the inspection
                                        process? Our concierge team is here.</p>

                                    <button>
                                        <FontAwesomeIcon icon={faPhone} />
                                        <a href="tel:+919810314831">Call Support</a>
                                    </button>
                                </div>
                            </div>
                        </div>


                        <div className="order-nav-container">

                            <div className="assigned-devic-details-container">
                                <div className="assigned-product-img">
                                    <Image
                                        src={repair_order_details.repair_prod_image}
                                        alt="Phone images"
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                    />
                                </div>

                                <div className="assigned-product-info">
                                    <span>Device Details</span>
                                    <h3>{repair_order_details?.repair_product} </h3>
                                    <p>{ }</p>
                                </div>
                            </div>

                            {repair_order_details?.pick_up_location && (
                                <div className="user-order-detail-container">
                                    <>
                                        <h2> <FontAwesomeIcon icon={faLocationDot} className='icon' />Location</h2>
                                        <div className="info">
                                            <p>Pickup Address :</p>
                                            <span style={{ marginLeft: "0px" }}>{repair_order_details.pick_up_location}</span>
                                        </div>
                                    </>
                                </div>
                            )}

                            <div className="user-order-detail-container">
                                <h2> <FontAwesomeIcon icon={faFile} className='icon' />Order Details</h2>
                                <div className="info">
                                    <p>Assigned To :</p>
                                    <span>{repair_order_details?.assigned_to ? repair_order_details?.assigned_to : "Not Assign Yet"}</span>
                                </div>

                                <div className="info">
                                    <p>Assigned Executive Number :</p>
                                    <span>{repair_order_details?.assigned_executive_number ? repair_order_details?.assigned_executive_number : "Not Assign Number Yet"}</span>
                                </div>

                                <div className="info">
                                    <p>Schedualed Date :</p>
                                    <span> {repair_order_details?.schedualed_date ? repair_order_details?.schedualed_date : "Not Assgined Scheduled Data"}</span>
                                </div>


                                <div className="info">
                                    <p>Time Slot :</p>
                                    <span>{repair_order_details?.time_slot ? repair_order_details?.time_slot : "Not Assgined Time Slots"} </span>
                                </div>

                                {/* <div className="info">
                                    <p>Payment Method  :</p>
                                    <span>GooglePay</span>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}