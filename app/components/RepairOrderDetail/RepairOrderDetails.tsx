import React from "react";
import "./repairorderdetails.scss";
import Image from 'next/image';
import { RepairOrderDetailPageProps } from "@/app/(screens)/repair-order-details/[repairOrderId]/page";
import { DeviceRepairReport } from "@/app/states/orderState";


type RepairOrderDetailProps = {
  devRes: RepairOrderDetailPageProps
};


export const RepairOrderDetails = ({ devRes }: RepairOrderDetailProps) => {
  const { repair_device_report, repair_order_details } = devRes

  return (
    <div className="repair-order-details-container">{
      repair_device_report && repair_order_details && (
        <div className="inner-repair-order-details-container">
          <div className="repair-order-details">
            <div className="repair-order-details-header">
              <span>Repair Order Details</span>
            </div>
            <div className="repair-order-body">
              <div className="detail-container">
                <span>Created By : </span>
                <p> {repair_order_details.user}</p>
              </div>

              <div className="detail-container">
                <span>User Email : </span>
                <p> {repair_order_details.email}</p>
              </div>

              <div className="detail-container">
                <span>Assigned To : </span>
                <p>{repair_order_details.assigned_to ? repair_order_details?.assigned_to : "Not Assign Yet"}</p>
              </div>

              <div className="detail-container">
                <span>Assigned Executive Number : </span>
                <p>{repair_order_details.assigned_executive_number ? repair_order_details?.assigned_executive_number : "Not Assign Number Yet"}</p>
              </div>

              <div className="detail-container">
                <span>Used Refferal Code : </span>
                <p>{repair_order_details.used_refferal_code ? repair_order_details?.used_refferal_code : "None"}</p>
              </div>

              <div className="detail-container">
                <span>Pickup Address : </span>
                <p> {repair_order_details.pick_up_location}</p>
              </div>

              <div className="detail-container">
                <span>City : </span>
                <p> {repair_order_details?.city ? repair_order_details?.city : "Not Assgined City"}</p>
              </div>

              <div className="detail-container">
                <span>State : </span>
                <p> {repair_order_details?.state ? repair_order_details?.state : "Not Assgined Data"}</p>
              </div>

              <div className="detail-container">
                <span>Status : </span>
                <p> {repair_order_details.status}</p>
              </div>

              <div className="detail-container">
                <span>Schedualed Date : </span>
                <p> {repair_order_details?.schedualed_date ? repair_order_details?.schedualed_date : "Not Assgined Scheduled Data"}</p>
              </div>

              <div className="detail-container">
                <span>Time Slot : </span>
                <p> {repair_order_details?.time_slot ? repair_order_details?.time_slot : "Not Assgined Time Slots"} </p>
              </div>
            </div>
          </div>

          <div className="nav-repair-order-details">
            <div className="inner-nav-repair-order-container">
              <div className="product-image-container">
                <Image
                  src={repair_device_report.product_image}
                  alt="Phone images"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                />
              </div>
              <div className="color-container">
                <span>{repair_order_details.repair_product}</span>
              </div>

              <div className="repair-parts-items-container">
                <div className="repair-parts-header">
                  <span>Repair Parts</span>
                </div>
                <div className="repair-parts-body">
                  <ul className="list-disc pl-6">
                    {
                      repair_device_report.repair_service.map((rep_service: DeviceRepairReport) => (
                        <li key={rep_service.id}>
                          {rep_service.name}
                        </li>
                      ))
                    }
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }

    </div>
  );
};
