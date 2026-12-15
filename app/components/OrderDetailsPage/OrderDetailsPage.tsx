// import React, { useCallback, useEffect, useState } from 'react'
import './orderdetailspage.scss'
import Image from 'next/image';
// import { useSession } from 'next-auth/react';
// import { getOrderDeviceReportAction } from '@/app/api/order/orders';
import { Accessory, ChildQuestion, DetailsOrder, DeviceReport, Warranty } from '@/app/states/orderState';
import { Report } from '@/app/states/orderState';
// import MyLoader from '../MyLoader/MyLoader';

type OrderDetailPageProps = {
    order_details: DetailsOrder | undefined;
    device_report: DeviceReport | undefined;
  };

type OrderDetailProps = {
    orderDetails: OrderDetailPageProps;
};

export const OrderDetailsPageComponent = ({ orderDetails }: OrderDetailProps) => {
    // const { data: session } = useSession();
    // const [orderReport, setOrderReport] = useState<OrderDeviceDetailsState>({
    //     order_details: undefined,
    //     device_report: undefined,
    //     success: false,
    //     loading: false,
    //     error: null
    // });
    // const fetchUserOrderReport = useCallback(async () => {
    //     if (!session) {
    //         return;
    //     }
    //     setOrderReport(prev => ({ ...prev, loading: true, error: null }));
    //     try {
    //         const addResponse = await getOrderDeviceReportAction(session?.accessToken, orderId)
    //         if (addResponse && addResponse.order_details) {
    //             setOrderReport({
    //                 order_details: addResponse.order_details,
    //                 device_report: addResponse.device_report,
    //                 success: true,
    //                 loading: false,
    //                 error: null
    //             });
    //         }


    //         else {
    //             setOrderReport(prev => ({
    //                 ...prev,
    //                 loading: false,
    //                 success: false,
    //                 error: addResponse?.error || "Failed to fetch order report"
    //             }));
    //         }
    //     }
    //     catch (e) {
    //         console.log(e)
    //         setOrderReport(prev => ({
    //             ...prev,
    //             loading: false,
    //             success: false,
    //             error: e instanceof Error ? e.message : "An unknown error occurred"
    //         }));
    //     }
    // }, [session, orderId])

    // useEffect(() => {
    //     fetchUserOrderReport();
    // }, [fetchUserOrderReport])

    return (
        <div className='order-details-page-container'>
            {/* {
                orderReport.loading && (
                    <MyLoader />
                )
            } */}
            {orderDetails && orderDetails.order_details && (
                <div className="inner-order-details-page-container">
                    <div className="pickup-detail-container">
                        <div className="pickup-detail-header">
                            <span>
                                Pickup Order Details | Order ID : {orderDetails.order_details?.id}
                            </span>
                        </div>
                        <div className="inner-pickup-detaail-container">
                            <div className="information-container">
                                <span>Created By : </span>
                                <p> {orderDetails.order_details?.user}</p>
                            </div>

                            <div className="information-container">
                                <span>User Email : </span>
                                <p>  {orderDetails.order_details?.email}</p>
                            </div>

                            <div className="information-container">
                                <span>Phone Number :  </span>
                                <p> +91 {orderDetails.order_details?.phone_number}</p>
                            </div>

                            <div className="information-container">
                                <span>Assigned To :</span>
                                <p>{orderDetails.order_details?.assigned_to ? orderDetails.order_details?.assigned_to : "Not Assign Yet"}</p>
                            </div>

                            <div className="information-container">
                                <span>Assigned Executive Number : </span>
                                <p> {orderDetails.order_details?.assigned_executive_number ? orderDetails.order_details?.assigned_executive_number : "Not Assign Yet"}</p>
                            </div>

                            <div className="information-container">
                                <span>Used Refferal Code :  </span>
                                <p>  None</p>
                            </div>


                            <div className="information-container">
                                <span>Pickup Address:  </span>
                                <p> {orderDetails.order_details?.pick_up_location}</p>
                            </div>


                            <div className="information-container">
                                <span>City : </span>
                                <p> {orderDetails.order_details?.city ? orderDetails.order_details?.city : "Not Updated Yet"}</p>
                            </div>


                            <div className="information-container">
                                <span>State : </span>
                                <p>{orderDetails.order_details?.state ? orderDetails.order_details?.state : "Not Updated Yet"}</p>
                            </div>


                            <div className="information-container">
                                <span>Status :  </span>
                                <p> {orderDetails.order_details?.status ? orderDetails.order_details?.status : "Not Updated Yet"}</p>
                            </div>
                            <div className="information-container">
                                <span>Schedualed Date: </span>
                                <p>  {orderDetails.order_details?.schedualed_date ? orderDetails.order_details?.schedualed_date : "Not Updated Yet"}</p>
                            </div>

                            <div className="information-container">
                                <span>Time Slot : </span>
                                <p> {orderDetails.order_details?.time_slot ? orderDetails.order_details?.time_slot : "Not Updated Yet"}</p>
                            </div>
                        </div>
                    </div>

                    <div className="device-detail-container">
                        <div className="device-image-container">
                            <Image
                                src={orderDetails.order_details.prod_image}
                                alt="Phone images"
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                            />
                        </div>
                        <div className="device-name-container">
                            <span>{orderDetails.order_details?.product}</span>
                        </div>
                        <div className="device-varient-container">
                            <button>{orderDetails.order_details?.variant}</button>
                        </div>
                        <div className="price-container">
                            {orderDetails.order_details?.final_price > 0 ? (
                                <>
                                  <p>Total :</p>
                                 <span>₹ {orderDetails.order_details?.final_price}</span>
                                </>
                            ): (
                                <div> <p>Disclaimer: Your device has contain many issues please contact to our customer support</p></div>
                            )}
                          
                           
                        </div>
                        <div className="device-evaluation-container">
                            <div className="evaluation-header">
                                <span>Device Evaluation</span>
                            </div>
                            {orderDetails.device_report?.report.map((parent: Report) => (
                                <div key={parent.parentId} className="phone-makes-call-container">
                                    <span>{parent.question}</span>
                                    {parent.child.length > 1 && parent.child.map((child: ChildQuestion) => (
                                        <ul key={child.id} style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                                            <li style={{ listStyleType: "disc", fontSize: "15px", lineHeight: "15px", paddingBottom:"6px"}}>{child.question_of_subquestion}</li>
                                        </ul>
                                    ))}
                                </div>
                            ))}

                            <div className="phone-makes-call-container">
                                <span>Belongings you have</span>
                                {orderDetails.device_report?.accessories.map((acess: Accessory) => (
                                    <ul key={acess.id} style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                                        <li style={{ listStyleType: "disc", fontSize: "15px", lineHeight: "15px", paddingBottom:"6px"}}>{acess.parent}</li>
                                    </ul>
                                ))}
                            </div>
                            <div className="phone-makes-call-container">
                                <span>Warranty</span>
                                {orderDetails.device_report?.warranty.map((warr: Warranty) => (
                                    <ul key={warr.id} style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                                        <li style={{ listStyleType: "disc", fontSize: "15px", lineHeight: "15px", paddingBottom:"6px"}}>{warr.warranty}</li>
                                    </ul>
                                ))}
                            </div>
                            {/* <div className="phone-makes-call-container">
                            <span>iPhone makes call</span>
                        </div> */}
                        </div>
                    </div>

                </div>
            )}

        </div>
    )
}
