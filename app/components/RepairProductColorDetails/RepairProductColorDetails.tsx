import React, { Dispatch, SetStateAction, useEffect } from 'react'
import "./productdetailcolor.scss";
import Image from "next/image";
import { RepairOrder, RepairOrderInit } from '@/app/states/orderState';
import { decryptData } from '@/app/utils/encryption';

interface RepairProductColorDetailsProps {
    repairOrder: RepairOrderInit | null;
    setRepairOrder: Dispatch<SetStateAction<RepairOrderInit | null>>;
}


export const RepairProductColorDetails = ({ repairOrder, setRepairOrder }: RepairProductColorDetailsProps) => {

    useEffect(() => {
        const storedRepairOrder = localStorage.getItem("r_ord");
        if (storedRepairOrder) {
            try {
                setRepairOrder(decryptData<RepairOrder>(storedRepairOrder));
            } catch (error) {
                console.error("Failed to parse order data:", error);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="repair-header">
            {repairOrder && (
                <>
                    <div className="device-image-container">
                        <Image
                            src={repairOrder?.repair_prod_image}
                            alt="No Image Color"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                            className="service-image"
                        />
                    </div>
                    <div className="device-name-container">
                        <span>{repairOrder?.repair_product}</span>
                        <p>
                            Colour: <b>{repairOrder?.color}</b>
                        </p>
                    </div>
                </>
            )}

        </div>
    )
}
