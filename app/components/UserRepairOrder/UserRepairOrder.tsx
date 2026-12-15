import React from "react";
import "./userrepairorder.scss";

import { UserRepairOrderList } from "@/app/states/orderState";
import Link from "next/link";
// import { UserOrderList } from '@/app/states/orderState';
// import Link from 'next/link';

interface RepairOrderProps {
  repair_orders: UserRepairOrderList[] | []
}


export const UserRepairOrder = ({ repair_orders }: RepairOrderProps) => {
  return (
    <div className="user-body-container">
      <div className="user-table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>Repair Orders</th>
              <th>Status</th>
              <th>Scheduled Date</th>
              <th>Action</th>
              <th>More Info</th>
              <th>Cancel Order</th>
            </tr>
          </thead>
          <tbody>
            {repair_orders.length > 0 ? (
              repair_orders?.map((order: UserRepairOrderList) => (
                <tr key={order.id}>
                  <td>{order.repair_product}</td>
                  <td>{order.status}</td>
                  <td>
                    {order.schedualed_date !== null
                      ? order.schedualed_date
                      : "Not Updated"}
                  </td>
                  <td>
                    <Link href={`/repair-update-order/${order.id}`}>
                      <button className="reschedule-button">
                        Reschedule
                      </button>
                    </Link>
                  </td>
                  <td>
                    <Link href={`/repair-order-details/${order.id}`}>
                      <button className="details-button">Details</button>
                    </Link>
                  </td>
                  <td>
                    <button className="action-button">Cancelled</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
