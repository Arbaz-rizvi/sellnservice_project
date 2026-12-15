// "use client"
// import React, { useCallback, useEffect, useState } from 'react'
// import {
//     ProductColor,
//     RepairProduct,
// } from "@/app/states/productState";
// import "./productcolor.scss"
// import Image from 'next/image';
// import { getRepairOrderInitAction } from '@/app/api/order/orders';
// import Link from 'next/link';

// interface RepairProductProps {
//     repair_product_color: RepairProduct;
//     categorySlug: string;
// }

// export const RepairProductColor = ({ repair_product_color, categorySlug }: RepairProductProps) => {
//     const [selectedColorId, setSelectedColorId] = useState<number | null>(null);
//     const [isSuccessInitOrder, setIsSuccessInitOrder] = useState<boolean>(false)
//     const [isLoading, setIsLoading] = useState<boolean>(false)

//     const createInialOrder = useCallback(async (pid: number, vid: number) => {
//         setIsLoading(true);
//         try {
//             const data = await getRepairOrderInitAction(Number(pid), Number(vid), categorySlug, repair_product_color.slug);
//             if (data?.repair_order_details) {
//                 setIsSuccessInitOrder(true);
//                 window.dispatchEvent(new Event("storage"));
//             }
//         } catch (error) {
//             console.error("Error initializing order:", error);
//         } finally {
//             setIsLoading(false); // this always runs
//         }
//     }, [categorySlug, repair_product_color]);

//     useEffect(() => {
//         if (selectedColorId !== null && repair_product_color.id) {
//             createInialOrder(repair_product_color.id, selectedColorId)
//         }

//     }, [selectedColorId, repair_product_color, createInialOrder]);

//     // useEffect(() => {
//     //     if (isSuccessInitOrder) {
//     //         router.push(`/repair-location`);
//     //     }
//     // }, [isSuccessInitOrder, router]);


//     if (!repair_product_color) {
//         return <div>Loading...</div>;
//     }

//       console.log("repair_product_color", repair_product_color);


//     return (
//         <div className="repair-container">
//             <div className="inner-rapair-container">
//                 <div className="repair-header-container">
//                     <span>{repair_product_color?.name} Repair & Replacement</span>
//                 </div>
//                 <div className="color-container">
//                     {repair_product_color && repair_product_color && repair_product_color?.product_color?.map(
//                         (color: ProductColor) => (

//                             <div
//                                 onClick={() => setSelectedColorId(color.id)}
//                                 style={{ cursor: 'pointer' }}
//                                 className="color-container-blocks" key={color.id}>
//                                 {isLoading && selectedColorId == color.id ? (
//                                     <div className="loading-overlay">
//                                         <span className="loading-spinner">Loading...</span>
//                                     </div>

//                                 ) : (
//                                     <>
//                                         <Link href={`/repair/repair-product-inspection?q_id=${repair_product_color.slug}`}>
//                                             <Image
//                                                 src={color.image_color}
//                                                 alt="Phone images"
//                                                 fill
//                                                 priority
//                                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
//                                             />
//                                         </Link>
//                                         <div className="model-name-container">{color.title}</div>
//                                     </>
//                                 )}
//                             </div>
//                         )
//                     )}
//                 </div>
//             </div>
//         </div>
//     )
// }
