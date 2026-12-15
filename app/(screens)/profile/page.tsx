
// "use client"
import React from 'react'
// import { UserProfileDetail } from '../../components/UserProfile/UserProfileDetail';
// import {useSession } from "next-auth/react";
import { getServerSession, Session } from 'next-auth';
// import { UserOrder } from '../../components/UserOrder/UserOrder';
import { authOptions } from '@/app/api/auth/[...nextauth]/option';
import { UserOrderList, UserRepairOrderList } from '@/app/states/orderState';
import { getUserOrdersAction, getUserRepairOrdersAction } from '@/app/api/order/orders';
import { MyProfile } from '@/app/components/MyProfile/MyProfile';

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/profile",
    },
  };
}

type UserOrdersResponse = {
  user_orders: UserOrderList[];
};

type UserRepairOrdersResponse = {
  user_repair_orders: UserRepairOrderList[];
};

const UserProfile = async () => {
  // const { data: session } = useSession();
  const session: Session | null = await getServerSession(authOptions);
  if (!session?.accessToken) {
    throw new Error("Unauthorized: No access token found.");
  }
  const { user_orders } : UserOrdersResponse = await getUserOrdersAction(session?.accessToken);
  const { user_repair_orders } : UserRepairOrdersResponse = await getUserRepairOrdersAction(session?.accessToken);
  

  return (
    <div className='full-page-container'>
      {/* <UserProfileDetail session={session} />
      <UserOrder session={session}/> */}
      {/* <UserProfileDetail
       session={session} 
       />
      <UserOrder orders={user_orders} repair_orders={user_repair_orders} /> */}
      <MyProfile orders={user_orders} repair_orders={user_repair_orders}/>
    </div>
  )
}

export default UserProfile;
