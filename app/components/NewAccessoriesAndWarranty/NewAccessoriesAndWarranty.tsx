'use client'

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import "./newaccessoriesandwarranty.scss"
import Image from "next/image";
import { Accessory, ProductDetailWarrantyAccessory, Warranty } from '@/app/states/productState';
import { DeviceReport } from '@/app/states/questionnaireState';
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from '@/app/states/deviceConfig';

type NewAccessoriesAndWarrantyProps = {
    onNext?: () => void;
    warrantyAccessories: ProductDetailWarrantyAccessory | null;
    setWarrantyList: Dispatch<SetStateAction<Warranty[] | []>>;
    warrantyList: Warranty[] | [];
    setAttachedAccessoriesList: Dispatch<SetStateAction<Accessory[] | []>>;
    attachedAccessoriesList: Accessory[] | [];
    mrp: number;
    parent: DeviceReport[] | [];
    orderId: number;
    orderVarId: number;
    isSameIMEI: boolean;
    selectedConfig: (
        | Ram
        | GraphicCard
        | Hardisk
        | ScreenSize
        | ModelYear
        | Processor
    )[];
}

export const NewAccessoriesAndWarranty = ({
    onNext,
    warrantyAccessories,
    setWarrantyList,
    warrantyList,
    setAttachedAccessoriesList,
    attachedAccessoriesList,
    isSameIMEI,
}: NewAccessoriesAndWarrantyProps) => {
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);

    const handleAccessories = (accessory: Accessory) => {
        // Check if the accessory is already in the attachedAccessoriesList
        const isAccessoryInList = attachedAccessoriesList.some(
            (item: Accessory) => item.id === accessory.id
        );
        if (isAccessoryInList) {
            // If the accessory is in the list, remove it
            const updatedList = attachedAccessoriesList.filter(
                (item: Accessory) => item.id !== accessory.id
            );
            setAttachedAccessoriesList(updatedList);
        } else {
            // If the accessory is not in the list, add it
            setAttachedAccessoriesList([...attachedAccessoriesList, accessory]);
        }
    };

    const handleWarranty = (item: Warranty) => {
        setWarrantyList([item]);
    };

    useEffect(() => {

        if (!isSameIMEI || !warrantyAccessories?.accessories) return;

        const originalBill = warrantyAccessories.accessories.find(
            (item: Accessory) => item.parent === "Orginal Bill"
        );
        if (!originalBill) return;

        setAttachedAccessoriesList(prev => {
            const alreadySelected = prev.some(
                item => item.id === originalBill.id
            );

            if (alreadySelected) return prev;

            return [...prev, originalBill];
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSameIMEI, warrantyAccessories]);

    useEffect(() => {
        if (!isSameIMEI && warrantyAccessories?.warranty?.length) {
            const maxWarrantyItem = warrantyAccessories.warranty.reduce(
                (max, item) =>
                    item.weightage > max.weightage ? item : max
            );

            setWarrantyList([maxWarrantyItem]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSameIMEI, warrantyAccessories]);

    useEffect(() => {
        if (!isSameIMEI && warrantyAccessories?.warranty?.length) {
            const maxWarrantyItem = warrantyAccessories.warranty.reduce(
                (max, item) =>
                    item.weightage > max.weightage ? item : max
            );

            setWarrantyList([maxWarrantyItem]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSameIMEI, warrantyAccessories])

    useEffect(() => {
        console.log("Warranty:", warrantyList);
        console.log("Warranty length:", warrantyList.length);

        setIsButtonDisabled(warrantyList.length === 0);
    }, [warrantyList]);

    return (
        <>
            <div className="accessories-and-warranty-body-container">
                <h2>
                    Select Your Device&apos;s Belongings</h2>
                <div className="accessories-container">
                    {warrantyAccessories !== null &&
                        warrantyAccessories.accessories
                            .filter(
                                (accessory: Accessory) => accessory.parent !== "Orginal Bill"
                                )
                            .map((accessories: Accessory) => (
                                <div
                                    onClick={() => handleAccessories(accessories)}
                                    key={accessories.id}
                                    className={`inner-accessories-container ${attachedAccessoriesList.some(
                                        (item: Accessory) => item.id === accessories.id
                                    )
                                        ? "selected"
                                        : ""
                                        }`}
                                >
                                    <div className="accessories-image-container">
                                        <Image
                                            src={accessories.image}
                                            alt="accessories"
                                            fill
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="accessories-name-container">
                                        <span>{accessories.parent}</span>
                                    </div>
                                </div>
                            ))}
                </div>

                {isSameIMEI ? (
                    <>
                        <h2 style={{ marginTop: "15px" }}>
                            How old is your device?
                        </h2>

                        <div className="warranty-container">
                            {warrantyAccessories !== null &&
                                warrantyAccessories.warranty.map((warranty: Warranty) => (
                                    <div
                                        key={warranty.id}
                                        onClick={() => handleWarranty(warranty)}
                                        className={`inner-warranty-container ${warrantyList.length > 0 &&
                                            warrantyList[0].id === warranty.id
                                            ? "selected"
                                            : ""
                                            }`}
                                    >
                                        <div className="warranty-image-container">
                                            <Image
                                                src={warranty.image}
                                                alt="accessories"
                                                fill
                                                loading="lazy"
                                            />
                                        </div>

                                        <div className="warranty-name-container">
                                            <span>{warranty.warranty}</span>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </>
                ) : (
                    <div className="imei-unavailable-card">

                        <div className="status-badge">
                            IMEI Information
                        </div>
                        <h3>IMEI Details Unavailable</h3>
                        <p>
                            We couldn&apos;t retrieve IMEI information for this device right now.
                            You can continue with the evaluation process.
                        </p>
                    </div>
                )}
            </div>
            <div className='submit-button-container'>
                <button disabled={isButtonDisabled} onClick={onNext} className={isButtonDisabled ? "disabled" : ""}>
                    <span>Submit</span>
                </button>
            </div>
        </>

    )
}