"use client"
import React, { useMemo, useState } from "react";
import "./orderrepairdeviceservice.scss";
import Select from 'react-select';
import { DeviceRepairReport, DeviceRepairReportDetails, RepairUpdatePickupOrderState } from "@/app/states/orderState";
import { UserAddress } from "@/app/states/userState";
import { useRouter } from 'next/navigation'
import Image from "next/image";
import { City, StateWithCity } from "@/app/states/fixtureState";
import { getuserAddressAction } from "@/app/api/accounts/user_address";
import { Session } from "next-auth";
import { repairOrderUpdateAction } from "@/app/api/order/orders";
import { RepairAddressModal } from "../RepairAddressModalForm/RepairAddressModal";
// import Select from './path-to-your-Select-component';

type OrderRepairDevicePageProps = {
  serviceReportData: DeviceRepairReportDetails;
  session: Session;
  slug: string | undefined;
};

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

export const OrderRepairDeviceService = ({ serviceReportData, session, slug }: OrderRepairDevicePageProps) => {
  const [cityOptions, setCityOptions] = useState<City[]>([]);
  const [stateCityList, setStateCityList] = useState<StateWithCity[]>([]);
  const router = useRouter();
  const [, setIsAddressLoading] = useState<boolean>(false)
  const [, setErrorMessage] = useState<string | null>(null)
  const today = useMemo(() => new Date(), []);
  const [repairUpdatePickupOrderState, setRepairUpdatePickupOrderState] = useState<RepairUpdatePickupOrderState>({
    update_repair_pickup_order: undefined,
    success: false,
    loading: false,
    error: null,
  });
  const [selectedAddress, setSelectedAddress] = useState<SelectedAddress | null>(null);
  const tomorrow = useMemo(() => {
    const t = new Date(today);
    t.setDate(t.getDate() + 1);
    return t;
  }, [today]);
  const [selectedDate, setSelectedDate] = useState(today.getHours() >= 18 ? tomorrow.toISOString().split("T")[0] : today.toISOString().split("T")[0]);
  const [couponCode, setCouponCode] = useState("")
  const [selectedTime, setSelectedTime] = useState<{ value: string; label: string }>(SelectTime[0])
  const [selectPayment, setSelectPayment] = useState<{ value: string; label: string }>(SelectPayment[0])
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [, setUserAddress] = useState<UserAddress[]>([])
  const [, setAddressError] = useState<string | null>(null)
  const [errors, setErrors] = useState({
    address: false,
    time: false,
    payment: false,
  });

  const openAddressModal = () => setIsAddressModalOpen(true);
  const closeAddressModal = () => setIsAddressModalOpen(false);

  const fetchUserAddress = async () => {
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
  }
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
    setRepairUpdatePickupOrderState(prev => ({ ...prev, loading: true }));
    try {
      if (selectPayment && selectedAddress && slug) {

        console.log(selectedDate, selectedTime.value)

        const updateOrderParams = {
          id: slug,
          referralCode: couponCode ? couponCode : null,
          address: String(selectedAddress.address),
          street: String(selectedAddress.street),
          landmark: String(selectedAddress.landmark),
          state: String(selectedAddress.state),
          city: selectedAddress.city,
          date: String(selectedDate),
          time: String(selectedTime.value),
          total: serviceReportData.report.price,
          payOption: selectPayment ? String(selectPayment.value) : null,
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
          router.push('/profile');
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

  return (
    <div className="repair-device-service">
      {serviceReportData.user_address && serviceReportData.report && (
        <form className="inner-repair-service" onSubmit={orderUpdateHandler} >
          {/* <form onSubmit={orderUpdateHandler}> */}
          <div className="details-container">
            <div className="order-header">
              <p>Enter details to schedule a repair pickup</p>
            </div>

            <div className="adderss-container">
              <div className="address-header">
                <p>Add Pickup Address</p>
              </div>
              <div className="select-adderss-container" style={{ border: errors.address ? "1px solid red" : "none" }}>
                <span>Select Address</span>
                {
                  serviceReportData.user_address.length > 0 && (
                    serviceReportData.user_address.map((address: UserAddress) => (

                      <div
                        className="radio-container flex items-center gap-2"
                        key={address.id}
                        onClick={() => handleAddressChange(address.id, address.street, address.landmark, address.name, address.city, address.state)}
                      >
                        <input type='radio' value={address.id}
                        checked={selectedAddress?.id === address.id}
                        />
                        <span>{address.name}, {address.landmark} {address.street}, {address.city}, {address.state}</span>
                      </div>
                    ))
                  )
                }
                <div className="radio-container">
                  <button onClick={openAddressModal}>
                    <span
                      style={{
                        marginRight: "4px",
                        color: "#636262",
                        fontSize: "18px",
                      }}
                    >
                      +
                    </span>{" "}
                    Add New Address{" "}
                  </button>
                </div>

              </div>
              <div className="date-header">
                <p>Schedule Repair Pickup</p>
                <div className="select-date-container">

                  <div className="date-container">
                    <span>Select Date</span>
                    <input type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={setMinDate}
                      max={setMaxDate}
                    />
                  </div>
                  <div className="select-time-container">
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
            </div>
          </div>

          <div className="detail-nav-container">
            <div className="inner-detail-nav-container">
              <div className="image-container">
                <Image
                  src={serviceReportData.report.product_image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
              <div className="color-name-container">
                <span>{serviceReportData.report.product_name}</span>
              </div>

              <div className="price-detail-container">
                <div className="added-repair-parts">
                  <h1>Quotation Summary</h1>
                  <ul>
                    {serviceReportData.report.repair_service?.map((rep: DeviceRepairReport) => (
                      <li key={rep.id}>
                        <p>{rep.name}</p>
                        <span>₹{rep.price}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="total-price-continer">
                    <p>Total Price</p>
                    <span>₹{serviceReportData.report.price}</span>
                  </div>

                  <button>
                    {repairUpdatePickupOrderState.loading ?
                      (
                        <span className="loader"></span>
                      ) : (
                        <span>Update Order</span>
                      )}
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* </form> */}
        </form>
      )}
      <RepairAddressModal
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
  );
};
