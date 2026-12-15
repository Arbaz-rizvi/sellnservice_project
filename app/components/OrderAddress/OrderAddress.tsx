'use client'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import "./orderaddress.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark, faClock, faHeadset, faHome, faLocationDot, faLock, faMoneyCheck, faShieldHalved, faTriangleExclamation, } from "@fortawesome/free-solid-svg-icons";
import { getuserAddressAction } from '@/app/api/accounts/user_address';
import { UserAddress } from '@/app/states/userState';
import { useSession } from 'next-auth/react';
import { AddressModal } from '../AddressModalForm/AddressModal';
import { City, StateWithCity } from '@/app/states/fixtureState';
import { UpdatePickupOrder, UpdatePickupOrderState } from '@/app/states/orderState';
import { getOrderPriceAction, getUserOrdersDetailAction, orderUpdateAction } from '@/app/api/order/orders';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { faGooglePay } from '@fortawesome/free-brands-svg-icons';
import {
    faWallet,
    faUniversity,
    faMobileScreen,
} from "@fortawesome/free-solid-svg-icons";

const SelectPayment = [
    { value: "Google Pay", label: "Google Pay", icon: faGooglePay, },
    { value: "Phone Pay", label: "PhonePe", icon: faMobileScreen, },
    { value: "Paytm", label: "Paytm", icon: faWallet, },
    { value: "Bank Transfer", label: "Bank Transfer", icon: faUniversity, },
    { value: "other", label: "Other", icon: faMoneyCheck, },
];

const timeSlots = [
    { label: "10:00 - 12:00", start: 10, end: 12 },
    { label: "12:00 - 02:00", start: 12, end: 14 },
    { label: "02:00 - 04:00", start: 14, end: 16 },
    { label: "04:00 - 06:00", start: 16, end: 18 },
];

// const timeSlots = [
//     { value: "", label: "Select Time Slot" },
//     { value: "10:00 AM - 12:00 PM", label: "10:00 AM - 12:00 PM" },
//     { value: "12:00 PM - 03:00 PM", label: "12:00 PM - 03:00 PM" },
//     { value: "03:00 PM - 06:00 PM", label: "03:00 PM - 06:00 PM" },
//     { value: "06:00 PM - 08:00 PM", label: "06:00 PM - 08:00 PM" },
// ];

// const couponCode = "FEST30"

const formatDateLocal = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
};

interface SelectedAddress {
    id: number,
    address: string,
    street: string;
    landmark: string;
    city: string;
    state: string;
}

interface OrderUpdateProps {
    orderId: string;
}

interface DevicePriceProps {
    device_price: number;
    device_mrp: number
}

const OrderAddress = ({ orderId }: OrderUpdateProps) => {

    // const [isChecked, setIsChecked] = useState(false);
    // const [termsError, setTermsError] = useState("");
    const [addError, setAddError] = useState("")

    const [showAll, setShowAll] = useState(false);
    const [stateCityList, setStateCityList] = useState<StateWithCity[]>([]);
    const [price, setPrice] = useState<DevicePriceProps | null>(null);
    const [updatePickupOrderState, setUpdatePickupOrderState] = useState<UpdatePickupOrderState>({
        update_pickup_order: undefined,
        success: false,
        loading: false,
        error: null,
    });

    const router = useRouter();
    const [cityOptions, setCityOptions] = useState<City[]>([]);
    const [, setErrorMessage] = useState<string | null>(null)
    const [, setIsAddressLoading] = useState<boolean>(false)
    // const [selected, setSelected] = useState<number | null>(null);
    const [userAddress, setUserAddress] = useState<UserAddress[]>([])
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<SelectedAddress | null>(null);
    const [, setAddressError] = useState<string | null>(null)
    const [orderDetail, setOrderDetail] = useState<UpdatePickupOrder | null>(null)
    const [selectPayment, setSelectPayment] = useState<string>(SelectPayment[0].value);
    const [selectedTime, setSelectedTime] = useState("");
    const [selectedTimeIndex, setSelectedTimeIndex] = useState<number | null>(null);

    const [filteredTimeSlots, setFilteredTimeSlots] = useState(timeSlots);



    const { data: session } = useSession();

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
    // ✅ India Time (auto updating)
    const [indiaNow, setIndiaNow] = useState(() =>
        new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }))
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setIndiaNow(
                new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }))
            );
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    const currentHour = indiaNow.getHours();
    const startFrom = currentHour >= 18 ? 1 : 0;
    const [selectedDateIndex, setSelectedDateIndex] = useState(0);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    // const BUFFER_MINUTES = 30;

    // ✅ Dates
    const dates = useMemo(() => {
        return Array.from({ length: 3 }, (_, i) => {
            const d = new Date(indiaNow);
            d.setHours(0, 0, 0, 0);
            d.setDate(d.getDate() + startFrom + i);

            return {
                label:
                    i === 0
                        ? startFrom === 0 ? "Today" : "Tomorrow"
                        : i === 1 && startFrom === 0
                            ? "Tomorrow"
                            : d.toLocaleDateString("en-IN", { weekday: "short" }),

                display: d.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                }),

                fullDate: d,
            };
        });
    }, [indiaNow, startFrom]);


    useEffect(() => {
        if (dates.length > 0) {
            setSelectedDate(dates[0].fullDate);
        }
    }, [dates]);

    useEffect(() => {
        if (!selectedDate) return;

        const today = new Date(indiaNow);

        const isToday =
            selectedDate.toDateString() === today.toDateString();

        if (isToday) {
            const currentHour = indiaNow.getHours();
            const currentMinute = indiaNow.getMinutes();

            const currentTime = currentHour + currentMinute / 60;

            const availableSlots = timeSlots.filter(
                (slot) => currentTime < slot.end
            );

            setFilteredTimeSlots(availableSlots);
        } else {
            setFilteredTimeSlots(timeSlots);
        }
    }, [selectedDate, indiaNow]);

    useEffect(() => {
        if (!selectedDate) return;

        const today = new Date(indiaNow);

        const isToday =
            selectedDate.toDateString() === today.toDateString();

        if (isToday) {
            const currentHour = indiaNow.getHours();
            const currentMinute = indiaNow.getMinutes();

            const currentTime = currentHour + currentMinute / 60;

            const availableSlots = timeSlots.filter((slot) => {
                return currentTime < slot.end;
            });

            setFilteredTimeSlots(availableSlots);
        } else {
            setFilteredTimeSlots(timeSlots);
        }
    }, [selectedDate, indiaNow]);

    // ✅ Auto select first slot
    useEffect(() => {
        if (filteredTimeSlots.length > 0 && selectedTimeIndex === null) {
            setSelectedTime(filteredTimeSlots[0].label);
            setSelectedTimeIndex(0);
        }
    }, [filteredTimeSlots, selectedTimeIndex]);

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

        // Terms validation
        // if (!isChecked) {
        //     setTermsError("Please accept terms & conditions");
        // } else {
        //     setTermsError("");
        // }

        // Address validation
        if (!selectedAddress) {
            setAddError("Please select an address");
        } else {
            setAddError("");
        }


        try {
            // const id = orderDetail?.id;
            if (selectPayment && selectedAddress && selectedDate && selectedTime && price) {
                const formmattedDate = formatDateLocal(selectedDate);
                setUpdatePickupOrderState(prev => ({ ...prev, loading: true }));
                const updateOrderParams = {
                    id: orderId,
                    referralCode: null,
                    address: String(selectedAddress.address),
                    street: String(selectedAddress.street),
                    landmark: String(selectedAddress.landmark),
                    state: String(selectedAddress.state),
                    city: selectedAddress.city,
                    date: formmattedDate,
                    time: String(selectedTime),
                    payOption: selectPayment,
                    token: session.accessToken,
                    total: price?.device_price,
                    mrp: price?.device_mrp,
                };
                const response: UpdatePickupOrderState = await orderUpdateAction(updateOrderParams)

                if (response.update_pickup_order) {
                    setUpdatePickupOrderState({
                        update_pickup_order: response.update_pickup_order,
                        success: true,
                        loading: false,
                        error: null,
                    });
                    router.push('/success');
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

        console.log("Loading....", updatePickupOrderState.loading, updatePickupOrderState.success)

        if (session) {
            fetchOrderDetails()
            fetchUserAddress();
            fetchPrice();
        };
    }, [session, fetchOrderDetails, fetchUserAddress, fetchPrice, updatePickupOrderState])




    return (
        <div className='full-page-container '>
            <div className="customer-order-detail-container">
                <div className="inner-customer-order-detail-container">



                    <div className="customer-order-body-container">
                        <div className="address-container">
                            <div className="pickup-address-container">
                                <h3><FontAwesomeIcon icon={faLocationDot} className="location-icon" />
                                    Pickup Address</h3>
                                <button onClick={openAddressModal}>
                                    <p>+ Add Address</p>
                                </button>

                            </div>
                            <div className={`address-box ${addError ? "address-error" : ""}`}>
                                {(showAll ? userAddress : userAddress.slice(0, 2)).map(
                                    (address: UserAddress) => (
                                        <div
                                            className="address-wrapper"
                                            key={address.id}
                                            onClick={() => handleAddressChange(address.id, address.street, address.landmark, address.name, address.city, address.state)}
                                        >
                                            <div className="address">
                                                <p>
                                                    <FontAwesomeIcon icon={faHome} className="address-icon" />
                                                    Home
                                                </p>

                                                <span>{address.name}, {address.landmark} {address.street}, {address.city}, {address.state}</span>

                                                {/* <h1>
                                                    <FontAwesomeIcon icon={faPhone} className="phone-icon" />
                                                    8810429099
                                                </h1> */}
                                            </div>

                                            <div className="radio-button">
                                                <input
                                                    type="radio"
                                                    value={address.id}
                                                    name="address"
                                                    checked={selectedAddress?.id === address.id}
                                                    onChange={() => {
                                                        // setSelectedAddress(address);
                                                        setAddError("");
                                                    }}
                                                    id={`address-${address.id}`}
                                                    className="large-radio-button"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                {userAddress.length > 2 && (
                                    <button
                                        className="view-all-btn"
                                        onClick={() => setShowAll(!showAll)}
                                    >
                                        {showAll ? "Show Less" : "View All"}
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="date-and-time-slot">
                            <h3><FontAwesomeIcon icon={faClock} className="location-icon" /> Preferred Time Slot</h3>
                            {/* Dates */}
                            <div className="date-container">
                                {dates.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`date ${selectedDateIndex === index ? "selected" : ""}`}
                                        onClick={() => {
                                            setSelectedDateIndex(index);
                                            setSelectedDate(item.fullDate);
                                            setSelectedTime("");
                                            setSelectedTimeIndex(null);
                                        }}
                                    >
                                        <span>{item.label}</span>
                                        <p>{item.display}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Time Slots */}
                            <div className="time-container">
                                {filteredTimeSlots.length > 0 ? (
                                    filteredTimeSlots.map((slot, index) => (
                                        <p
                                            key={index}
                                            className={`time-slot ${selectedTimeIndex === index ? "time-selected" : ""}`}
                                            onClick={() => {
                                                setSelectedTimeIndex(index);
                                                setSelectedTime(slot.label);
                                            }}
                                        >
                                            {slot.label}
                                        </p>
                                    ))
                                ) : (
                                    <p>No slots available today</p>
                                )}
                            </div>
                        </div>

                        <div className="payment-container">
                            <p><FontAwesomeIcon icon={faWallet} className="location-icon" /> Payment Method</p>
                            <div className="inner-payment-container">
                                {SelectPayment.map((item, index) => (
                                    <div
                                        key={index}
                                        className="payment-box"
                                        onClick={() => setSelectPayment(item.value)}
                                        style={{
                                            border:
                                                selectPayment === item.value
                                                    ? "2px solid #0095ac"
                                                    : "1px solid #ccc",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={item.icon} className="location-icon" />
                                        <p>{item.label}</p>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => {
                                    router.push(`/confirm-order/${orderId}`);
                                }}
                                disabled={updatePickupOrderState.loading}
                            >
                                {updatePickupOrderState.loading ? (
                                    <span className="loader"></span>
                                ) : (
                                    <span>
                                        <FontAwesomeIcon icon={faLock} className="lock-icon" />
                                        {" "}Continue
                                    </span>
                                )}
                            </button>

                        </div>

                    </div>




                    {orderDetail && (
                        <div className="customer-order-navbar">
                            <div className="customr-navbar-header">
                                <span>final payout value</span>
                                {price && price.device_price > 0 ? (
                                    <div className="header-price">
                                        <h2>₹{price.device_price}</h2>
                                        {/* <p>save ₹4,200</p> */}
                                    </div>
                                ) : (
                                    <div className="disclaimer-container">
                                        <p>Device Requires Attention</p>
                                    </div>
                                )}

                            </div>
                            {
                                price && price.device_price > 0 && (
                                    <>
                                        <div className="product-detail-container">
                                            <div className="product-image-container">
                                                <Image src={orderDetail.prod_image} alt={orderDetail.prod_image} className="product-image" width={250} height={250} />
                                            </div>
                                            <div className="details">
                                                <h1>₹{orderDetail.auto_evaluated_price} </h1>
                                                <p>{orderDetail.variant}</p>
                                                {/* <span>Flawless</span> */}
                                            </div>
                                        </div>
                                        <div className="price-detail-container">
                                            <div className="best-value">
                                                <p>Best Value</p>
                                                <p>₹{price?.device_price}</p>
                                            </div>
                                            {/* <div className="best-value">
                                                <p>Festival Bonus</p>
                                                <p style={{ color: "#0095ac" }}>+ ₹3,000</p>
                                            </div> */}
                                            <div className="best-value">
                                                <p >Pickup Charges</p>
                                                <p style={{ color: "#0095ac" }}> ₹0.00 </p>
                                            </div>

                                            <div className="best-value">
                                                <p >Processing Fee</p>
                                                <p style={{ color: "#0095ac" }}> ₹0.00</p>
                                            </div>

                                        </div>
                                        <div className="total-payout-container">
                                            <p>Total Payout</p>
                                            <p>₹{price?.device_price}</p>
                                        </div>
                                        {/* <div className="details-buttons-container">
                                            <button>price locked</button>
                                            <button>data wiped</button>
                                        </div> */}
                                        {/* <div className="terms-and-condition">
                                            <input
                                                type="checkbox"
                                                id="terms"
                                                name="terms"
                                                value="agree"
                                                checked={isChecked}
                                                onChange={(e) => {
                                                    setIsChecked(e.target.checked);
                                                    setTermsError("");
                                                }}
                                            />
                                            <p>I hereby agree to the Terms & Conditions for selling my device in the respective condition</p>
                                        </div>
                                        {termsError && (
                                            <p className="error-text">{termsError}</p>
                                        )}
                                        {addError && (
                                            <p className="error-text">{addError}</p>
                                        )} */}
                                    </>
                                )
                            }

                            <div className="confirm-button-container">
                                {price && price.device_price > 0 ? (
                                    <button
                                        onClick={orderUpdateHandler}
                                    >
                                        {updatePickupOrderState.loading ?
                                            (
                                                <span className="loader"></span>
                                            ) : (
                                                <span> <FontAwesomeIcon icon={faLock} className="lock-icon" /> Confirm Sale</span>
                                            )}
                                    </button>
                                ) : (
                                    <div className="issues-disclaimer">
                                        <div className="multipal-issue-container">
                                            <div className="alert-container">
                                                <FontAwesomeIcon icon={faTriangleExclamation} className="icon" />
                                            </div>
                                            <div className="alert-text-container">
                                                <h3>Multiple Issues Detected</h3>
                                                <p>Your device inspection identified several hardware or
                                                    functional issues. Because of this, the payout cannot be
                                                    finalized automatically.</p>
                                            </div>
                                        </div>
                                        <div className="alert-defects">
                                            <div className="issue-text">
                                                <span><FontAwesomeIcon icon={faCircleXmark} className="icon" />Device condition does not match selected details</span>
                                            </div>
                                            <div className="issue-text">
                                                <span><FontAwesomeIcon icon={faCircleXmark} className="icon" />Further manual verification required</span>
                                            </div>
                                        </div>

                                        <div className="issue-support-container">
                                            <div className="need-help-icon-container">
                                                <FontAwesomeIcon icon={faHeadset} className="icon" />
                                            </div>
                                            <div className="need-help-text">
                                                <h3>Support</h3>
                                                <p>Our support team is here to assist you with the next steps.</p>
                                                <h4>Contact Support</h4>
                                            </div>
                                        </div>
                                        <div className="secure-and-safe">
                                            <div className="icon-container">
                                                <FontAwesomeIcon icon={faShieldHalved} className="icon" />
                                            </div>
                                            <div className="secure-and-safe-text">
                                                <h2>Secure & Safe</h2>
                                                <p>Your data is protected and will only be used to help resolve this issue.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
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

export default OrderAddress