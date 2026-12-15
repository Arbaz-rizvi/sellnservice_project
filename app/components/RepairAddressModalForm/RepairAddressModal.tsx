import React, { Dispatch, SetStateAction } from 'react'
import { Dialog, DialogBody } from "@material-tailwind/react";
import { RepairAddressInputForm } from './RepairAddressInputForm';
import { City, StateWithCity } from '@/app/states/fixtureState';

interface AddressModalProps {
    isOpen: boolean,
    fetchUserAddress: () => void,
    closeModal: () => void
    stateCityList: StateWithCity[]
    cityOptions: City[]
    setStateCityList: Dispatch<SetStateAction<StateWithCity[]>>;
    setCityOptions: Dispatch<SetStateAction<City[]>>;
    setIsAddressLoading: Dispatch<SetStateAction<boolean>>;
    setErrorMessage: Dispatch<SetStateAction<string | null>>;
}

export const RepairAddressModal = ({
    isOpen,
    closeModal,
    fetchUserAddress,
    stateCityList,
    cityOptions,
    setStateCityList,
    setCityOptions,
    setIsAddressLoading,
    setErrorMessage
}: AddressModalProps) => {

    return (
        <>
            <Dialog style={{ border: "15px solid #394b38", borderRadius: "10px" }}
                placeholder="true"
                onPointerEnterCapture={() => { }}
                onPointerLeaveCapture={() => { }}
                open={isOpen} handler={closeModal}>

                <DialogBody placeholder="true"
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}>
                    <RepairAddressInputForm
                        stateCityList={stateCityList}
                        cityOptions={cityOptions}
                        setStateCityList={setStateCityList}
                        setCityOptions={setCityOptions}
                        setIsAddressLoading={setIsAddressLoading}
                        setErrorMessage={setErrorMessage}
                        closeModal={closeModal}
                        fetchUserAddress={fetchUserAddress}
                    />
                </DialogBody>

            </Dialog>
        </>
    );
}
