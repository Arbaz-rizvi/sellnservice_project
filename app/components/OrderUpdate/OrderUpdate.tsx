"use client"
import { City, StateWithCity } from '@/app/states/fixtureState';
import { UpdatePickupOrder, UpdatePickupOrderState } from '@/app/states/orderState';
import { UserAddress } from '@/app/states/userState';
import { useRouter } from 'next/navigation'
import './orderupdate.scss'
import Select from 'react-select';
import Image from 'next/image';
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { AddressModal } from '../AddressModalForm/AddressModal';
import { getuserAddressAction } from '@/app/api/accounts/user_address';
import { useSession } from 'next-auth/react';
import { getOrderPriceAction, getUserOrdersDetailAction, orderUpdateAction } from '@/app/api/order/orders';


interface SelectedAddress {
    id: number,
    address: string,
    street: string;
    landmark: string;
    city: string;
    state: string;
}

const SelectTime = [
    // { value: "", label: "Select Time Slot" },
    { value: "10:00 : 12:00", label: "10:00 : 12:00" },
    { value: "12:00 : 02:00", label: "12:00 : 02:00" },
    { value: "02:00 : 04:00", label: "02:00 : 04:00" },
    { value: "04:00 : 06:00", label: "04:00 : 06:00" },
]

const SelectPayment = [
    // { value: "", label: "Select Payment Method" },
    { value: "Google Pay", label: "Google Pay" },
    { value: "Phone Pay", label: "Phone Pay" },
    { value: "Paytm", label: "Paytm" },
    { value: "Bank Transfer", label: "Bank Transfer" },
    { value: "other", label: "Other" },
]
interface OrderUpdateProps {
    orderId: string;
}

interface DevicePriceProps {
    device_price: number;
    device_mrp: number
}

export const OrderUpdate = ({ orderId }: OrderUpdateProps) => {
    const [stateCityList, setStateCityList] = useState<StateWithCity[]>([]);
    const [price, setPrice] = useState<DevicePriceProps | null>(null)
    const [updatePickupOrderState, setUpdatePickupOrderState] = useState<UpdatePickupOrderState>({
        update_pickup_order: undefined,
        success: false,
        loading: false,
        error: null,
    });
    const [orderDetail, setOrderDetail] = useState<UpdatePickupOrder | null>(null)
    const [cityOptions, setCityOptions] = useState<City[]>([]);

    const [, setIsAddressLoading] = useState<boolean>(false)
    // const [filteredTimeSlots, setFilteredTimeSlots] = useState(SelectTime);
    const [, setErrorMessage] = useState<string | null>(null)
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<SelectedAddress | null>(null);
    const [selectedTime, setSelectedTime] = useState<{ value: string; label: string }>(SelectTime[0])
    const [selectPayment, setSelectPayment] = useState<{ value: string; label: string }>(SelectPayment[0])
    const [couponCode, setCouponCode] = useState("")
    const [userAddress, setUserAddress] = useState<UserAddress[]>([])

    const [, setAddressError] = useState<string | null>(null)
    const router = useRouter();
    const [errors, setErrors] = useState({
        address: false,
        time: false,
        payment: false,
    });
    const { data: session } = useSession();
    const today = useMemo(() => new Date(), []);
    // const tomorrow = useMemo(() => new Date(), []);
    // tomorrow.setDate(today.getDate() + 1);
    const tomorrow = useMemo(() => {
        const t = new Date(today);
        t.setDate(t.getDate() + 1);
        return t;
    }, [today]);
    // const today = new Date().toISOString().split("T")[0];
    const [selectedDate, setSelectedDate] = useState(today.getHours() >= 18 ? tomorrow.toISOString().split("T")[0] : today.toISOString().split("T")[0]);

    const openAddressModal = () => setIsAddressModalOpen(true);
    const closeAddressModal = () => setIsAddressModalOpen(false);

    const handleAddressChange = (id: number, street: string, landmark: string, address: string, city: string, state: string) => {
        setSelectedAddress({
            id,
            address,
            street,
            landmark,
            city,
            state,
        });
    };

    console.log("selected date", selectedDate)
    console.log("selected time", selectedTime)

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

    const fetchOrderDetails = useCallback(async () => {
        if (!session) {
            return;
        }
        try {
            const orderResponse = await getUserOrdersDetailAction(session.accessToken, orderId)
            if (orderResponse.order_details) {
                setOrderDetail(orderResponse.order_details)
            }
            else {
                console.log("something went wrong")
            }
        } catch (error) {
            console.log(error)
        }
    }, [session, orderId])

    const fetchPrice = useCallback(async () => {
        if (!session) {
            return;
        }
        try {
            const priceResponse = await getOrderPriceAction(session?.accessToken, orderId, selectedAddress?.city)
            if (priceResponse.evaluation_price) {
                setPrice(priceResponse.evaluation_price)
            }

        } catch (error) {
            console.log(error);

        }
    }, [session, orderId, selectedAddress?.city])

    const orderUpdateHandler = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!session) {
            return;
        }
        const newErrors = {
            address: selectedAddress === null,
            time: selectedTime === null,
            payment: selectPayment === null,
        };

        setErrors(newErrors);

        // If any field is missing, stop execution
        if (newErrors.address || newErrors.time || newErrors.payment) {
            return;
        }
        setUpdatePickupOrderState(prev => ({ ...prev, loading: true }));
        try {
            const id = orderDetail?.id;
            console.log(selectedDate);
            
            if (selectPayment && selectedAddress && id) {

                const updateOrderParams = {
                    id: id,
                    referralCode: couponCode ? couponCode : null,
                    address: String(selectedAddress.address),
                    street: String(selectedAddress.street),
                    landmark: String(selectedAddress.landmark),
                    state: String(selectedAddress.state),
                    city: selectedAddress.city,
                    date: String(selectedDate),
                    time: String(selectedTime.value),
                    payOption: selectPayment && String(selectPayment.value),
                    token: session.accessToken,
                    total: price!.device_price,
                    mrp: price!.device_mrp,
                };
                const response: UpdatePickupOrderState = await orderUpdateAction(updateOrderParams)

                if (response.update_pickup_order) {
                    setUpdatePickupOrderState({
                        update_pickup_order: response.update_pickup_order,
                        success: true,
                        loading: false,
                        error: null,
                    });
                    router.push('/profile');
                }
                else {
                    setUpdatePickupOrderState(prev => ({ ...prev, success: false, loading: false, error: "Something went wrong" }));
                }
            }
        }
        catch (error) {

            setUpdatePickupOrderState(prev => ({ ...prev, success: false, loading: false, error: "Something went wrong" }));
            console.error("Error in checkPriceHandler:", error);

        }
    }

    useEffect(() => {
        if (session) {
            fetchOrderDetails()
            fetchUserAddress();
            fetchPrice();
        };
    }, [session, fetchOrderDetails, fetchUserAddress, fetchPrice])

    const setMaxDate = useMemo(() => {
        const date = new Date(today);
        if (today.getHours() < 18) {
            date.setDate(today.getDate() + 2);
        } else {
            date.setDate(tomorrow.getDate() + 2);
        }
        return date.toISOString().split("T")[0];
    }, [today, tomorrow]);

    const setMinDate = useMemo(() => {
        const date = new Date(today);
        if (today.getHours() >= 18) {
            date.setDate(tomorrow.getDate());
            // date.setDate(today.getDate());
        } else {
            date.setDate(today.getDate());
        }

        return date.toISOString().split("T")[0]
    }, [today, tomorrow])

    return (
        <div className='address-detail-container'>
            <div className="inner-address-detail-container">
                <div className="body-detail-container">
                    <form onSubmit={orderUpdateHandler}>
                        <div className="add-address-detail">
                            <span>Add Address Details and Schedule PickUp!</span>
                        </div>
                        <div className="personal-information-container">
                            <div className="personal-text-container">
                                <span>Personal Information</span>
                            </div>
                            <div className="detail-container">
                                <div className="name-container">
                                    <p>Name: </p>
                                    <span> {session?.user.name}</span>
                                </div>
                                <div className="name-container">
                                    <p> Phone Number: </p>
                                    <span> {session?.user.phone_number}</span>
                                </div>
                                <div className="name-container">
                                    <p>Email: </p>
                                    <span> {session?.user.email}</span>
                                </div>
                            </div>
                        </div>

                        <div className="add-pickUp-address">
                            <span>Add Pickup Address</span>
                        </div>
                        <div className="personal-address-container">
                            <div className="select-address-container" style={{ border: errors.address ? "1px solid red" : "none" }}>
                                <div className="address-header">
                                    <span>Select Address</span>
                                    <p>* Selecting address is mandatory to place order</p>
                                    {
                                        userAddress.length > 0 && (
                                            userAddress.map((address: UserAddress) => (

                                                <div
                                                    className="address-container"
                                                    key={address.id}
                                                    onClick={() => handleAddressChange(address.id, address.street, address.landmark, address.name, address.city, address.state)}
                                                >
                                                    <input type='radio' value={address.id}
                                                        checked={selectedAddress?.id === address.id}
                                                    // onChange={() => handleAddressChange(address.id, address.street, address.landmark, address.name, address.city, address.state)} 
                                                    />
                                                    <span>{address.name}, {address.landmark} {address.street}, {address.city}, {address.state}</span>
                                                </div>
                                            ))
                                        )
                                    }

                                    <div className="add-address-container">
                                        <button onClick={openAddressModal}>
                                            <p>+</p>
                                            <span>Add New Address</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="shadule-pickup-container">
                            <span>Schedule Pickup</span>
                            <p>* Selecting date is mandatory to place order</p>
                        </div>
                        <div className="shadule-date-container">
                            <div className="inner-shadule-date-container">
                                <div className="date-container">
                                    <span>Select Date</span>
                                    <input type="date"
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        min={setMinDate}
                                        max={setMaxDate}
                                    />
                                </div>
                                <div className="time-container">

                                    <span>Select Time</span>
                                    <Select
                                        className='select-input-container'
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                border: errors.time ? "1px solid red" : provided.border,
                                            }),
                                        }}
                                        options={SelectTime}
                                        value={selectedTime}
                                        onChange={(option) => option && setSelectedTime(option)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="shadule-pickup-container">
                            <span>Payment Details</span>
                            <p>* Selecting Payment Option is mandatory</p>
                        </div>
                        <div className="shadule-date-container">
                            <div className="inner-shadule-date-container">

                                <div className="time-container">
                                    <span>Preferred Payment Option</span>
                                    <Select
                                        className='select-input-container'
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                border: errors.payment ? "1px solid red" : provided.border,
                                            }),
                                        }}

                                        options={SelectPayment}
                                        value={selectPayment}
                                        placeholder='Select Payment Method'
                                        onChange={(option) => option && setSelectPayment(option)}
                                    />
                                </div>

                                <div className="date-container">
                                    <span>Coupoun Code</span>
                                    <input
                                        type="text"
                                        placeholder='Coupoun Code (Optional)'
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                    />
                                </div>

                            </div>
                        </div>
                        <div className="update-your-order-container">
                            {price && price.device_price > 0 ? (
                                <button>
                                    {updatePickupOrderState.loading ?
                                        (
                                            <span className="loader"></span>
                                        ) : (
                                            <span>Schedule Pickup</span>
                                        )}
                                </button>
                            ) : (
                                <div>
                                    <p>Disclaimer: Your device has contain many issues please contact to our customer suppert</p>
                                </div>
                            )}

                        </div>
                    </form>
                </div>
                {orderDetail && (
                    <div className="nav-detail-container">
                        <div className="device-image-container">
                            <div className="inner-device-image-container">
                                <Image
                                    src={orderDetail.prod_image}
                                    alt="Phone images"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                />
                            </div>
                        </div>
                        <div className="device-name-container">
                            <span>{orderDetail.product}</span>
                        </div>

                        <div className="device-varient-container">
                            <span>{orderDetail.variant}</span>
                        </div>
                        <div className="Offered-Price-container">
                            {price && price.device_price > 0 ? (
                                <>
                                    <span>Offered Price After Evaluation</span>
                                    <p>Evaluated Price: {price.device_price} </p>
                                    <p>Pickup Charges: 0.00</p>
                                    <span>Total: ₹ {price.device_price}</span>
                                </>
                            ) : (
                                <div>
                                    <p>Disclaimer: Your device has contain many issues please contact to our customer suppert</p>
                                </div>
                            )}


                        </div>
                    </div>
                )}
            </div>
            <AddressModal
                stateCityList={stateCityList}
                cityOptions={cityOptions}
                setStateCityList={setStateCityList}
                setCityOptions={setCityOptions}
                setIsAddressLoading={setIsAddressLoading}
                setErrorMessage={setErrorMessage}
                isOpen={isAddressModalOpen}
                closeModal={closeAddressModal}
                fetchUserAddress={fetchUserAddress} />
        </div>
    )
}