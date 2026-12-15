"use client";
import React, { useEffect, useRef, useState } from "react";
import "./repairdeviceservice.scss";
import { useSession } from "next-auth/react";
// import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ProductAttachedServiceState,
  AttachedService,
} from "@/app/states/productState";
import {
  RepairPickupOrderState,
} from "@/app/states/orderState";
import { createRepairOrderAction } from "@/app/api/order/orders";
// import { LoginModal } from "../Modal/LoginModal";
import { LoginModal2 } from "../Modal/LoginModal2";
import { ReapirSelectCities } from "../RepairSelectCities/RepairSelectCities";
import { Location } from "@/app/states/questionnaireState";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
// import { RepairProductColorDetails } from "../RepairProductColorDetails/RepairProductColorDetails";

export interface RepairProductColor {
  id: number;
  title: string;
  product_color_value: string | null;
  image_color: string;
  product_title: string;
  product_image: string;
  product_category: string;
  product_brand: string;
}

interface RepairServicePageProps {
  services: ProductAttachedServiceState;
  results: Location[] | undefined;
  colorResults: RepairProductColor;
}

export const RepairDeviceService = ({ services, results, colorResults }: RepairServicePageProps) => {
  const { data: session } = useSession();
  const previousSession = useRef(session);
  const [attachedRepairServices, setAttachedRepairServices] = useState<
    AttachedService[] | []
  >([]);
  const [isChecked, setIsChecked] = useState(false);
  const [total, setTotal] = useState<number>(0);
  const router = useRouter();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [, setSelectedCity] = useState<string | null>(null);
  const [step, setStep] = useState(0);


  const [repairPickupOrderState, setRepairPickupOrderState] =
    useState<RepairPickupOrderState>({
      repair_pickup_order: undefined,
      success: false,
      loading: false,
      error: null,
      isRepairOrderIncomplete: false,
    });
  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);

  const handleAttachedService = (service: AttachedService) => {
    // Check if the accessory is already in the attachedAccessoriesList
    const isAccessoryInList = attachedRepairServices.some(
      (item: AttachedService) => item.id === service.id
    );
    if (isAccessoryInList) {
      // If the accessory is in the list, remove it
      const updatedList = attachedRepairServices.filter(
        (item: AttachedService) => item.id !== service.id
      );
      setAttachedRepairServices(updatedList);
    } else {
      // If the service is not in the list, add it
      setAttachedRepairServices([...attachedRepairServices, service]);
    }
  };

  useEffect(() => {
    const newTotal = attachedRepairServices.reduce(
      (acc, item) => acc + item.price,
      0
    );
    setTotal(newTotal);
  }, [attachedRepairServices]);

  const handleBookIncompleteOrder = async () => {
    if (!session) {
      openLoginModal();
      return;
    }
    setRepairPickupOrderState((prev) => ({ ...prev, loading: true }));
    try {
      const response: RepairPickupOrderState = await createRepairOrderAction(
        total,
        attachedRepairServices,
        services.results.id,
        colorResults.id,
        session.accessToken
      );
      if (response && response.repair_pickup_order) {
        setRepairPickupOrderState({
          repair_pickup_order: response.repair_pickup_order,
          success: true,
          loading: false,
          error: null,
          isRepairOrderIncomplete: false,
        });
        window.dispatchEvent(new Event("storage"));
        router.push(
          `/repair-service-order?key=${response.repair_pickup_order.id}`
        );
      } else {
        setRepairPickupOrderState((prev) => ({
          ...prev,
          success: false,
          loading: false,
        }));
        console.error("Repair Order creation failed:", response);
      }
    } catch (error) {
      setRepairPickupOrderState((prev) => ({
        ...prev,
        success: false,
        loading: false,
        error: "Something went wrong",
      }));
      console.error("Error in checkPriceHandler:", error);
    }
  };
  useEffect(() => {
    if (session && !previousSession.current && isChecked) {
      handleBookIncompleteOrder();
    }
    previousSession.current = session;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, previousSession]);

  console.log("services....", services)



  return (
    <div className="repair-service-container">
      <div className="inner-repair-service-container">
        <LoginModal2 isOpen={isLoginModalOpen} closeModal={closeLoginModal} />
        {services && services.results && (
          <div className="info-device-containe">
            {/* <RepairProductColorDetails
              repairOrder={repairOrder}
              setRepairOrder={setRepairOrder}
            /> */}

            <div className="repair-device-info-container">
              <div className="repair-device-image">
                <div className="image-bg"></div>

                <Image
                  src={colorResults.product_image}
                  alt={colorResults.product_title}
                  width={140}
                  height={140}
                  priority
                />
              </div>

              <div className="repair-device-content">
                <div className="breadcrumb">

                  <FontAwesomeIcon icon={faHome} />
                  <span>Devices</span>
                  <span className="arrow">›</span>
                  <span>{colorResults.product_brand}</span>
                  <span className="arrow">›</span>
                  <strong>{colorResults.product_title}</strong>
                </div>

                <h1>{colorResults.product_title}</h1>

                {/* <p>
                  powerful performance and premium design of the latest
                  iPhone.
                </p> */}

                <div className="repair-color-card">
                  <div className="color-left">
                    <span
                      className="color-box"
                      style={{
                        backgroundColor: colorResults.product_color_value || "#0A0A0A",
                      }}
                    />
                    <span>{colorResults.title}</span>
                  </div>
                </div>
              </div>

              <div className="dots"></div>
            </div>

            {step === 0 && <ReapirSelectCities onNext={() => setStep(1)} setSelectedCity={setSelectedCity} results={results} />}


            {/* <div className="defects-container">
              {services.results.attached_repair_service.map(
                (service: AttachedService) => (
                  <div className="repair-product-container" key={service.id}>
                    <div className="inner-repair-container">
                      <div className="repair-product-image">
                        <Image
                          src={service.service_image}
                          alt=""
                          fill
                          priority
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                          className="service-image"
                        />
                      </div>
                      <div className="repair-content-container">
                        <p>{service.name}</p>
                        <span>₹{service.price}</span>
                        <button
                          className={`${attachedRepairServices.some(
                            (item: AttachedService) => item.id === service.id
                          )
                            ? "selected"
                            : ""
                            }`}
                          onClick={() => handleAttachedService(service)}
                        >{`${attachedRepairServices.some(
                          (item: AttachedService) => item.id === service.id
                        )
                          ? "Remove -"
                          : "Add +"
                          }`}</button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div> */}


            {step === 1 &&
              <>
                <p className="main-heading">Select Your Repair Service</p>
                <div className="repair-body-container">
                  <div className="repair-card-container">
                    {services.results.attached_repair_service.map(
                      (service: AttachedService) => (
                        <div
                          key={service.id}
                          className="repair-card"
                        >
                          <div className="card-decoration">
                            <span className="yellow-line"></span>
                            <span className="blue-line"></span>
                            <div className="dot-pattern">
                              {[...Array(12)].map((_, i) => (
                                <span key={i}></span>
                              ))}
                            </div>
                          </div>
                          <div className="repair-card-content">
                            <div className="repair-icon">
                              <Image
                                src={service.service_image}
                                alt={service.name}
                                width={35}
                                height={35}
                              >

                              </Image>
                            </div>
                            <div className="repair-info">
                              <h3>{service.name}</h3>
                              <div className="repair-card-footer">
                                <h2>₹{service.price}</h2>
                                <button
                                  className={`${attachedRepairServices.some(
                                    (item: AttachedService) => item.id === service.id
                                  )
                                    ? "selected"
                                    : ""
                                    }`}
                                  onClick={() => handleAttachedService(service)}
                                >
                                  {`${attachedRepairServices.some(
                                    (item: AttachedService) => item.id === service.id
                                  )
                                    ? "Remove -"
                                    : "Add +"
                                    }`}
                                </button>
                              </div>
                            </div>
                          </div>
                          {/* Show only for Motherboard */}
                          {service.repair_description &&
                            <div className="motherboard-disclaimer">
                              <div className="disclaimer-icon">✓</div>
                              <p>
                                {service.repair_description}
                              </p>
                            </div>
                          }
                        </div>
                      )
                    )}
                  </div>
                </div>
              </>
            }

          </div>

        )}




        {/* <div className="defects-detail-container">
          <div className="inner-defects-detail-container">
            <div className="price-header">
              <p>Quotation Summary</p>
            </div>
            {attachedRepairServices.length > 0 &&
              attachedRepairServices.map((service: AttachedService) => (
                <div
                  className="repair-product-added-container"
                  key={service.id}
                >
                  <ul>
                    <li>
                      <span>{service.name}</span>
                      <p>₹{service.price}</p>
                    </li>
                  </ul>
                </div>
              ))}
            <div
              className="repair-product-added-container"
              style={{
                borderBottom: "1px solid #dbdbdb",
                borderTop: "1px solid #dbdbdb",
                marginTop: "10px",
                height: "50px ",
              }}
            >
              <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                Total Amount
              </span>
              <p>
                <b>{total > 0 && `₹${total}`}</b>
              </p>
            </div>
            <div className="trems-and-condation-container">
              <input type="checkbox" onChange={(e) => setIsChecked(e.target.checked)} />{" "}
              <span>I agree to the Terms and Conditions</span>
            </div>

            <div className="book-order-button">
              <button
                className={
                  !(isChecked && attachedRepairServices.length > 0) ? "disabled-button" : ""
                }
                disabled={!(isChecked && attachedRepairServices.length > 0)}
                onClick={handleBookIncompleteOrder}
              >
                {repairPickupOrderState.loading ? (
                  <span className="loader"></span>
                ) : (
                  <span> Book Order</span>
                )}
              </button>
            </div>
          </div>
        </div> */}




        <div className="repair-nav-container">
          <div className="repair-summary-card">
            <div className="repair-summary-header">
              <h2>Repair Summary</h2>
            </div>
            <div className="repair-summary-body">

              {attachedRepairServices.length > 0 &&
                attachedRepairServices.map((service: AttachedService, index) => (
                  <div
                    key={service.id}
                    className="repair-summary-info">
                    <div className="repair-summary-number">
                      <span>{index + 1}</span>
                    </div>
                    <div className="repair-summary-title">
                      {service.name}
                    </div>
                    <div className="repair-summary-price">
                      <span className="new-price">₹{service.price}</span>
                    </div>
                  </div>
                ))}

              <div className="repair-total">
                <div>
                  <h4>Estimated Total</h4>
                  <span>
                    <input
                      type="checkbox"
                      onChange={(e) => setIsChecked(e.target.checked)}
                    >
                    </input>i agree to the terms and conditions and confirm the device is in specified condation
                  </span>
                </div>
                <h2>{total > 0 && `₹${total}`}</h2>
              </div>
              <button className={
                !(isChecked && attachedRepairServices.length > 0) ? "disabled-button" : "booking-btn"
              }
                disabled={!(isChecked && attachedRepairServices.length > 0)}
                onClick={handleBookIncompleteOrder}>
                {repairPickupOrderState.loading ? (
                  <span className="loader"></span>
                ) : (
                  <span> Continue to Booking</span>
                )}
              </button>
            </div>
          </div>
          <div className="repair-help-card">
            <div>
              <h3>Need expert advice?</h3>
              <p>Talk to a repair specialist</p>
            </div>
            <div className="chat-icon">
            </div>
          </div>
        </div>

        {/* {step === 1 &&
          <div className="repair-total-pticr-next-btn">
            <div className="repair-bottom-card">
              <div className="repair-bottom-content">
                <div className="repair-bottom-text">
                  <h3>
                    {total > 0 ? "You're All Set" : "Select Repair Service"}
                  </h3>

                  <p>₹{total || 0}</p>
                </div>

                <button
                  className="repair-submit-btn"
                  disabled={total <= 0}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        } */}
      </div>
    </div>
  );
};


