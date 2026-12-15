"use client"
// import React, { useCallback, useEffect, useState } from 'react'
import { LocationState } from '@/app/states/questionnaireState';
import { OrderDetail } from '../../components/OrderDetail/OrderDetail';
import { TopSellingModels } from '../../components/TopSellingModels/TopSellingModels';
// import { Order } from '@/app/states/orderState';
// import { decryptData } from '@/app/utils/encryption';
import { VariantResponse } from '@/app/states/productState';
import { SellSelectCities } from '../SellSelectCities/SellSelectCities';
import { useState } from 'react';

interface OrderManagerProps {
    product_variant: VariantResponse;
    cities: LocationState | undefined;
}

const OrderManager = ({ product_variant, cities }: OrderManagerProps) => {

    const [enhancedPrice, setEnhancedPrice] = useState<number | null>(product_variant?.variant.price || null);
    const [showCities, setShowCities] = useState(true);

    const handleCitySelect = () => {
        setShowCities(false);
    };

    return (
        <div className=''>
            {showCities ? (
                <SellSelectCities
                    cities={cities}
                    setEnhancedPrice={setEnhancedPrice}
                    onCitySelect={handleCitySelect}
                />
            ) : (
                <>
                    <OrderDetail product_variant={product_variant} enhancedPrice={enhancedPrice} />
                    <TopSellingModels />
                </>
            )}
        </div>
    )
}

export default OrderManager;
