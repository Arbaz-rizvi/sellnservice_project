'use client'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import "./repairaddress.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faHome, faLocationDot, faLock } from "@fortawesome/free-solid-svg-icons";
import { getuserAddressAction } from '@/app/api/accounts/user_address';
import { UserAddress } from '@/app/states/userState';
import { AddressModal } from '../AddressModalForm/AddressModal';
import { City, StateWithCity } from '@/app/states/fixtureState';
import { DeviceRepairReportDetails, RepairUpdatePickupOrderState } from '@/app/states/orderState';
import { repairOrderUpdateAction } from '@/app/api/order/orders';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Session } from 'next-auth';
import { faGooglePay } from '@fortawesome/free-brands-svg-icons';
import {
    faWallet,
    faUniversity,
    faMobileScreen,
    faMoneyCheckDollar,
} from "@fortawesome/free-solid-svg-icons";

const SelectPayment = [
    { value: "Google Pay", label: "Google Pay", icon: faGooglePay, },
    { value: "Phone Pay", label: "PhonePe", icon: faMobileScreen, },
    { value: "Paytm", label: "Paytm", icon: faWallet, },
    { value: "Bank Transfer", label: "Bank Transfer", icon: faUniversity, },
    { value: "other", label: "Other", icon: faMoneyCheckDollar, },
];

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
    serviceReportData: DeviceRepairReportDetails;
    session: Session;
    slug: string | undefined;
}

const RepairAddress = ({ serviceReportData, session, slug }: OrderUpdateProps) => {
    const [addError, setAddError] = useState("")
    const [showAll, setShowAll] = useState(false);
    const [stateCityList, setStateCityList] = useState<StateWithCity[]>([]);
    // const [price, setPrice] = useState<DevicePriceProps | null>(null);
    const [repairUpdatePickupOrderState, setRepairUpdatePickupOrderState] = useState<RepairUpdatePickupOrderState>({
        update_repair_pickup_order: undefined,
        success: false,
        loading: false,
        error: null,
    });
    const [cityOptions, setCityOptions] = useState<City[]>([]);
    const [, setErrorMessage] = useState<string | null>(null)
    const [, setIsAddressLoading] = useState<boolean>(false)
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<SelectedAddress | null>(null);
    const [, setAddressError] = useState<string | null>(null)
    const [userAddress, setUserAddress] = useState<UserAddress[]>([])
    const [selectPayment, setSelectPayment] = useState<string>(SelectPayment[0].value);
    const [selectedTimeIndex, setSelectedTimeIndex] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState("");

    const router = useRouter();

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


    useEffect(() => {
        fetchUserAddress();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const timeSlots = [
        { label: "10:00 - 12:00", start: 10, end: 12 },
        { label: "12:00 - 02:00", start: 12, end: 14 },
        { label: "02:00 - 04:00", start: 14, end: 16 },
        { label: "04:00 - 06:00", start: 16, end: 18 },
    ];

    const [filteredTimeSlots, setFilteredTimeSlots] = useState(timeSlots);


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

            const availableSlots = timeSlots.filter((slot) => {
                return currentTime < slot.end;
            });

            setFilteredTimeSlots(availableSlots);
        } else {
            setFilteredTimeSlots(timeSlots);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedDate, indiaNow]);

    // ✅ Auto select first slot
    useEffect(() => {
        if (filteredTimeSlots.length > 0 && selectedTimeIndex === null) {
            setSelectedTime(filteredTimeSlots[0].label);
            setSelectedTimeIndex(0);
        }
    }, [filteredTimeSlots, selectedTimeIndex]);


    const orderUpdateHandler = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!session) {
            return;
        }

        // Address validation
        if (!selectedAddress) {
            setAddError("Please select an address");
        } else {
            setAddError("");
        }


        try {
            if (selectPayment && selectedAddress && selectedDate && slug) {
                const formmattedDate = formatDateLocal(selectedDate);
                setRepairUpdatePickupOrderState(prev => ({ ...prev, loading: true }));
                const updateOrderParams = {
                    id: slug,
                    referralCode: null,
                    address: String(selectedAddress.address),
                    street: String(selectedAddress.street),
                    landmark: String(selectedAddress.landmark),
                    state: String(selectedAddress.state),
                    city: selectedAddress.city,
                    date: formmattedDate,
                    time: String(selectedTime),
                    total: serviceReportData.report.price,
                    payOption: selectPayment,
                    token: session?.accessToken
                };
                const response: RepairUpdatePickupOrderState = await repairOrderUpdateAction(updateOrderParams)

                if (response.update_repair_pickup_order) {
                    setRepairUpdatePickupOrderState({
                        update_repair_pickup_order: response.update_repair_pickup_order,
                        success: true,
                        loading: false,
                        error: null,
                    });
                    router.push('/request-success');
                }
                else {
                    setRepairUpdatePickupOrderState(prev => ({ ...prev, success: false, loading: false, error: "Something went wrong" }));
                }
            }
        }
        catch (error) {
            setRepairUpdatePickupOrderState(prev => ({ ...prev, success: false, loading: false, error: "Something went wrong" }));
            console.error("Error in checkPriceHandler:", error);

        }
    }

    useEffect(() => {
        console.log(addError, "errore")
    }, [addError])


    console.log(serviceReportData, "service reapair data")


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
                                {(showAll ? userAddress : userAddress.slice(0, 2) || []).map(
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
                                            </div>

                                            <div className="radio-button">
                                                <input
                                                    type="radio"
                                                    value={address.id}
                                                    name="address"
                                                    checked={selectedAddress?.id === address.id}
                                                    onChange={() => {
                                                        setAddError("");
                                                    }}
                                                    id={`address-${address.id}`}
                                                    className="large-radio-button"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                {userAddress && userAddress.length > 2 && (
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
                                        className={`date ${selectedDateIndex === index ? "selected" : ""
                                            }`}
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
                                            className={`time-slot ${selectedTimeIndex === index ? "time-selected" : ""
                                                }`}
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
                            {/* <div className="enter-account-detail">
                                <p><FontAwesomeIcon icon={faWallet} className="location-icon" />
                                    Enter Account/UPI deatils</p>
                            </div> */}

                        </div>

                    </div>
                    {serviceReportData.report && (
                        <div className="customer-order-navbar">
                            <div className="customr-navbar-header">
                                <span>final payout value</span>
                                {serviceReportData.report && (
                                    <div className="header-price">
                                        <h2>₹{serviceReportData.report.price}</h2>
                                    </div>
                                )}

                            </div>
                            <div className="product-detail-container">
                                <div className="product-image-container">
                                    <Image src={serviceReportData.report.product_image} alt={serviceReportData.report.product_image} className="product-image" width={250} height={250} />
                                </div>
                                <div className="details">
                                    <h1>{serviceReportData.report.product_name}</h1>
                                    <div className="color-details">
                                        <span
                                            className="color-box"
                                            style={{
                                                backgroundColor: serviceReportData.report.product_color || "#0A0A0A",
                                            }}
                                        />

                                        <span className="color-name">{serviceReportData.report.product_color}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="price-detail-container">
                                {serviceReportData.report.repair_service.map((service, index) => (
                                    <div key={index} className="best-value">
                                        <p>{service.name}</p>
                                        <p style={{ color: "#0095ac" }}>
                                            ₹{service.price ?? "0.00"}
                                        </p>
                                    </div>
                                ))}

                            </div>
                            <div className="total-payout-container">
                                <p>Total Payout</p>
                                <p>₹{serviceReportData.report.price}</p>
                            </div>

                            <p className='add-error'>{addError}</p>
                            <div className="confirm-button-container">
                                <button
                                    onClick={orderUpdateHandler}
                                >
                                    {repairUpdatePickupOrderState.loading ?
                                        (
                                            <span className="loader"></span>
                                        ) : (
                                            <span> <FontAwesomeIcon icon={faLock} className="lock-icon" /> Confirm </span>
                                        )}
                                </button>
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

export default RepairAddress