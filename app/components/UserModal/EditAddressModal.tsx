import { Dialog, DialogBody, DialogFooter, Button } from '@material-tailwind/react'
import React, { useCallback, useEffect, useState } from 'react'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup";
import './editaddressmodal.scss'
import Select, { SingleValue } from 'react-select';
import { UserAddress } from '@/app/states/userState'
import { useSession } from 'next-auth/react';
import { addNewUserAddressAction, deleteAddressAction, getuserAddressAction } from '@/app/api/accounts/user_address'
import { getStateCityAction } from '@/app/api/fixtures/fixtures';
import { City, StateWithCity } from '@/app/states/fixtureState';
import { Controller, useForm } from 'react-hook-form';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


interface StateOption {
    id: number;
    name: string;
}

interface CityOption {
    id: number;
    name: string;
}

const schema = yup.object().shape({
    address: yup.string().required("Address is required"),
    street: yup.string().required('Street is required'),
    landmark: yup.string().required('Landmark is required'),
    state: yup.object().shape({
        id: yup.number().required(),
        name: yup.string().required(),
    }).required("State is required"),
    city: yup.object().shape({
        id: yup.number().required(),
        name: yup.string().required(),
    }).nullable().required("City is required"),
});

interface AddressFormData {
    address: string;
    street: string;
    landmark: string;
    state: StateOption;
    city: CityOption;
}

interface AddressProps {
    isOpen: boolean,
    closeModal: () => void
}

export const EditAddressModal = ({ isOpen, closeModal }: AddressProps) => {
    const { data: session } = useSession();
    const [stateCityList, setStateCityList] = useState<StateWithCity[]>([]);
    const [cityOptions, setCityOptions] = useState<City[]>([]);
    const [userAddress, setUserAddress] = useState<UserAddress[]>([])
    const [, setAddressError] = useState<string | null>(null)
    const [addressLoading, setIsAddressLoading] = useState<boolean>(false)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [deleteAddressLoading, setDeleteAddressLoading] = useState<boolean>(false)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [error, setError] = useState<string | null>(null)

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const fetchUserAddress = useCallback(async () => {
        if (!session) {
            return;
        }
        try {
            const addResponse = await getuserAddressAction(session?.accessToken, session?.user.phone_number)
            if (addResponse.user_address) {
                setUserAddress(addResponse.user_address)
            }

            else {
                setAddressError(addResponse.error)
            }
        }
        catch (e) {
            console.log(e)
        }
    }, [session])

    const fetchCityState = useCallback(async () => {

        try {
            const response = await getStateCityAction()
            if (response.results) {
                setStateCityList(response.results)
            }
        }
        catch (error) {
            console.error(error);
        }

    }, [])
    const handleStateChange = (selectedOption: SingleValue<StateWithCity>) => {
        if (!selectedOption) {
            setCityOptions([]);
            return;
        }

        const state = stateCityList.find((state) => state.id === selectedOption.id) || null;

        setCityOptions(state ? state.cities : []);
    };

    const onSubmit = async (data: AddressFormData) => {
        console.log("clicked");


        if (!session) {
            return;
        }
        setIsAddressLoading(true);
        try {
            const result = await addNewUserAddressAction(
                session?.user.id,
                session.accessToken,
                data.address,
                data.street,
                data.landmark,
                data.state.name,
                data.city.name
            );
            if (result.user_info) {
                fetchUserAddress();
                reset();
                // closeModal();
            }
        } catch (error) {
            console.error("Error create User: ", error);
            setError("Something Went Wroing");
        } finally {
            setIsAddressLoading(false);
        }
    }

    const deleteAddressHandler = async (addressId: number) => {
        if (!session) {
            return;
        }
        setDeleteAddressLoading(true);
        try {
            const result = await deleteAddressAction(
                session.accessToken,
                addressId,
                session?.user.id,
            );
            if (result.user_info) {
                fetchUserAddress();
            }
        } catch (error) {

            setError(`Something Went Wroing: ${error}`);
        } finally {
            setDeleteAddressLoading(false);
        }
    }

    useEffect(() => {
        if (session) {
            fetchUserAddress();
            fetchCityState();
        };
    }, [session, fetchUserAddress, fetchCityState])

    return (
        <>
            {isOpen && (
                <Dialog
                    placeholder="true"
                    className="address-custom-dialog"
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}
                    open={isOpen}
                    handler={closeModal}
                    animate={{
                        mount: { scale: 1, y: 0 },
                        unmount: { scale: 0.9, y: -100 },

                    }}
                >
                    <DialogBody
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    >
                        <div className='address-body-container'>
                            <div className="address-container">
                                {userAddress &&
                                    userAddress.map((address: UserAddress) => (
                                        <div key={address.id} className="added-address-container">
                                            <span>{address.state}, {address.city}</span>
                                            <p>{address.name}, {address.landmark} {address.street} </p>

                                            <div className="trash-icon-container">
                                                <FontAwesomeIcon
                                                    icon={faTrash}
                                                    className="delete-icon"
                                                    onClick={() => deleteAddressHandler(address.id)}
                                                />

                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                            <div className="edit-adderss">

                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="add-city-container">
                                        <div className="add-address">
                                            <span>Address</span>
                                            <Controller
                                                control={control}
                                                name="address"
                                                render={({ field }) => (
                                                    <input
                                                        type="text"
                                                        id="address"
                                                        placeholder='Enter Address'
                                                        {...field}
                                                        maxLength={50}
                                                        className={` ${errors.address ? "input-error" : ""}`}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                    <div className="add-city-container" >

                                        <div className="street-container">
                                            <span>Street</span>
                                            <Controller
                                                control={control}
                                                name="street"
                                                render={({ field }) => (
                                                    <input
                                                        type="text"
                                                        id="street"
                                                        placeholder='Enter Street'
                                                        {...field}
                                                        maxLength={50}
                                                        className={` ${errors.street ? "input-error" : ""}`}
                                                    />
                                                )}
                                            />
                                        </div>

                                        <div className="street-container">
                                            <span>Nearest Landmark</span>
                                            <Controller
                                                control={control}
                                                name="landmark"
                                                render={({ field }) => (
                                                    <input
                                                        type="text"
                                                        id="landmark"
                                                        placeholder='Any Nearest Landmark'
                                                        {...field}
                                                        maxLength={50}
                                                        className={`${errors.landmark ? "input-error" : ""}`}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>

                                    <div className="add-city-container" >

                                        <div className="street-container">
                                            <span>State</span>
                                            <Controller
                                                name="state"
                                                control={control}
                                                render={({ field }) => (
                                                    <Select
                                                        {...field}
                                                        className={`${errors.state ? "input-error" : ""}`}
                                                        isClearable={false}
                                                        options={stateCityList}
                                                        getOptionLabel={(option) => option.name}
                                                        getOptionValue={(option) => String(option.id)}
                                                        value={stateCityList.find((option) => option.id === field.value?.id) || null}
                                                        onChange={(selectedOption) => {
                                                            field.onChange(selectedOption);
                                                            handleStateChange(selectedOption);
                                                        }}
                                                    />
                                                )}
                                            />

                                        </div>

                                        <div className="street-container">
                                            <span>City</span>
                                            <Controller
                                                name="city"
                                                control={control}
                                                render={({ field }) => (
                                                    <Select
                                                        {...field}
                                                        className={`${errors.city ? "input-error" : ""}`}
                                                        isClearable={false}
                                                        options={cityOptions}
                                                        getOptionLabel={(option) => option.name}
                                                        getOptionValue={(option) => String(option.id)}
                                                        value={cityOptions.find((option) => option.id === field.value?.id) || null}
                                                        onChange={(selectedOption) => {
                                                            field.onChange(selectedOption);
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                    {/* <div>
                                    <p>Error</p>
                                </div> */}
                                    <div className="address-submit-button-container">
                                        <button>
                                            {addressLoading ?
                                                (
                                                    <span className="loader"></span>
                                                ) : (
                                                    <span>Submit</span>
                                                )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </DialogBody>
                    <DialogFooter
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                        className="footer-containe"

                    >
                        <Button
                            placeholder="true"
                            onPointerEnterCapture={() => { }}
                            onPointerLeaveCapture={() => { }}
                            onClick={closeModal}
                            className="close-btn">
                            <span>Close</span>
                        </Button>
                    </DialogFooter>
                </Dialog>

            )}
        </>
    )
}