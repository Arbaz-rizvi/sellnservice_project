// import React, { useEffect, useState } from 'react'
// import { Session } from "next-auth";
"use client";
import { UserOrderList, UserRepairOrderList } from "@/app/states/orderState";
import "./userorder.scss";
import Link from "next/link";
import { useState } from "react";
import { UserRepairOrder } from "../UserRepairOrder/UserRepairOrder";

interface UserOrderProps {
  // session: Session | null;
  orders: UserOrderList[] | [];
  repair_orders: UserRepairOrderList[] | []
}

export const UserOrder = ({ orders, repair_orders }: UserOrderProps) => {
  const [activeTab, setActiveTab] = useState<"sell" | "repair">("sell");
  // const { orders }: UserOrderList[]  = await getUserOrdersAction(session?.accessToken)
  // const [orders, setOrders] = useState<UserOrderList[] | []>([])

  // const fetchOrder = async (token: string) => {
  //     const response = await getUserOrdersAction(token)
  //     if (response && response.user_orders) {
  //         setOrders(response.user_orders)
  //     }
  // }

  // useEffect(() => {
  //     if (session) {
  //         fetchOrder(session.accessToken)
  //     }
  // }, [session])
  return (
    <div className="user-order-container">
      <div className="inner-user-order-container">
        <div className="user-header-container">
          <h3>My Order</h3>
        </div>
        <div className="user-update-container">
          <div className="all-orders-containe">
            <button
              className={activeTab === "sell" ? "active" : ""}
              onClick={() => setActiveTab("sell")}
            >
              <span>Sell Orders</span>
            </button>
          </div>
          <div className="completed-order-container">
            <button
              className={activeTab === "repair" ? "active" : ""}
              onClick={() => setActiveTab("repair")}
            >
              <span>Repair Orders</span>
            </button>
          </div>
        </div>
        {activeTab === "sell" && (
          <div className="user-body-container">
            <div className="user-table-container">
              <table className="user-table">
                <thead>
                  <tr>
                    <th>Orders</th>
                    <th>Status</th>
                    <th>Scheduled Date</th>
                    <th>Action</th>
                    <th>More Info</th>
                    <th>Cancel Order</th>
                  </tr>
                </thead>
                <tbody>
                  {orders && orders.length > 0 ? (
                    orders?.map((order: UserOrderList) => (
                      <tr key={order.id}>
                        <td>{order.product}</td>
                        <td>{order.status}</td>
                        <td>
                          {order.schedualed_date !== null
                            ? order.schedualed_date
                            : "Not Updated"}
                        </td>
                        <td>
                          <Link href={`/order-update/${order.id}`}>
                            <button className="Reschedule-button">
                              Reschedule
                            </button>
                          </Link>
                        </td>
                        <td>
                          <Link href={`/order-details/${order.id}`}>
                            <button className="Details-button">Details</button>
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
        )}

        {activeTab === "repair" && (
            <UserRepairOrder repair_orders={repair_orders} />
        )}
      </div>
    </div>
  );
};
