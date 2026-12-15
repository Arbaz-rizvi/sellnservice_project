// 'use client'

// import React, { useState } from "react";
import "./productvarient.scss";
import Image from "next/image";
import {
    ProductDetail,
} from "@/app/states/productState";
import { ProductVariantInput } from "./ProductVariantInput";
// import { getOrderInitAction } from "@/app/api/order/orders";
// import { OrderState } from "@/app/states/orderState";
interface ProductDetailPageProps {
    categorySlug: string;
    product_details: ProductDetail;
}

export const ProductVarient = ({
    categorySlug,
    product_details,
}: ProductDetailPageProps) => {

    // const [orderInit, setOrderInit] = useState<OrderState | null>(null);

    // const handleVariantPress = async (variantId: number) => {
    //     const data = await getOrderInitAction(product_details?.id as number, variantId, product_details?.cat_slug as string);
    //     setOrderInit(data)
    // };


    return (
        <div className="product-page-container">
            {product_details && product_details && (
                <div className="product-main-section flex items-start lg:items-center">
                    <div className="product-images-section">
                        <div className="main-image-container">
                            <Image
                                src={product_details.image}
                                alt="Phone images"
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                className="product-main-image"
                            />
                        </div>
                    </div>

                    <div className="product-info-section">
                        <div className="product-header">
                            <h1 className="product-name">{product_details.name}</h1>
                            <p className="valuation-info">Device evaluation may be subject to change upon physical examination</p>
                        </div>

                        {/* <div className="estimated-value-box">
                                <div className="value-label">ESTIMATED VALUE</div>
                                <div className="value-amount">
                                    {orderInit?.order_details != undefined
                                        ? `Up to ₹${orderInit?.order_details?.market_retail_price?.toLocaleString()}`
                                        : "₹XX,XXX"}
                                </div>
                            </div> */}

                        <div className="variant-selection">
                            <div className="selection-title">
                                <p>Select Your Variant</p>
                            </div>
                            <ProductVariantInput
                                variants={product_details.variants}
                                categorySlug={categorySlug}
                            // onVariantPress={handleVariantPress}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};