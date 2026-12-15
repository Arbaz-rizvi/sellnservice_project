"use client";
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import "./accessrioesandwarranty.scss";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Accessory,
  ProductDetailWarrantyAccessory,
  Warranty,
} from "@/app/states/productState";
import { createOrderAction } from "@/app/api/order/orders";
import { DeviceReport } from "@/app/states/questionnaireState";
import { useSession } from "next-auth/react";
import { PickupOrderState } from "@/app/states/orderState";
import { LoginModal } from "../Modal/LoginModal";
import {
  GraphicCard,
  Hardisk,
  ModelYear,
  Processor,
  Ram,
  ScreenSize,
} from "@/app/states/deviceConfig";
interface AccessoriesAndWarrantyProps {
  warrantyAccessories: ProductDetailWarrantyAccessory | null;
  setWarrantyList: Dispatch<SetStateAction<Warranty[] | []>>;
  setAttachedAccessoriesList: Dispatch<SetStateAction<Accessory[] | []>>;
  attachedAccessoriesList: Accessory[] | [];
  warrantyList: Warranty[] | [];
  mrp: number;
  parent: DeviceReport[] | [];
  orderId: number;
  orderVarId: number;
  selectedConfig: (
    | Ram
    | GraphicCard
    | Hardisk
    | ScreenSize
    | ModelYear
    | Processor
  )[];
}

export const AccessoriesAndWarranty = ({
  warrantyAccessories,
  setWarrantyList,
  setAttachedAccessoriesList,
  attachedAccessoriesList,
  warrantyList,
  mrp,
  parent,
  orderId,
  orderVarId,
  selectedConfig,
}: AccessoriesAndWarrantyProps) => {
  const { data: session } = useSession();
  const [pickupOrderState, setPickupOrderState] = useState<PickupOrderState>({
    pickup_order: undefined,
    success: false,
    loading: false,
    error: null,
    isOrderIncomplete: false,
  });
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const previousSession = useRef(session);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);
  const [selectedCity, ] = useState<null | string>(localStorage.getItem("ci")
    ? JSON.parse(atob(localStorage.getItem("ci") as string))
    : null)

  const router = useRouter();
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

  const checkPriceHandler = async () => {
    if (!session) {
      openLoginModal();
      return;
    }

    setPickupOrderState((prev) => ({ ...prev, loading: true }));
    try {
      const response: PickupOrderState = await createOrderAction(
        mrp,
        selectedCity,
        parent,
        attachedAccessoriesList,
        warrantyList,
        orderId,
        orderVarId,
        selectedConfig,
        session.accessToken,
        false
      );

      if (response && response.pickup_order) {
        setPickupOrderState({
          pickup_order: response.pickup_order,
          success: true,
          loading: false,
          error: null,
          isOrderIncomplete: false,
        });
        window.dispatchEvent(new Event("storage"));
        router.push("/confirm");
      } else {
        setPickupOrderState((prev) => ({
          ...prev,
          success: false,
          loading: false,
        }));
        console.error("Order creation failed:", response);
      }
    } catch (error) {
      setPickupOrderState((prev) => ({
        ...prev,
        success: false,
        loading: false,
        error: "Something went wrong",
      }));
      console.error("Error in checkPriceHandler:", error);
    }
  };

  useEffect(() => {
    if (session && !previousSession.current) {
      checkPriceHandler();
    }
    previousSession.current = session;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, previousSession]);

  useEffect(() => {
    if (attachedAccessoriesList.length > 0 && warrantyList.length > 0) {
      setIsButtonDisabled(false)
    }
  }, [warrantyList, attachedAccessoriesList])

  return (
    <div className="inner-body-container">
      <div className="inner-header">
        <h3>Select Your {"Device's"} Belongings</h3>
        <span>You can select more than one</span>
      </div>

      <div className="accessories-container">
        <LoginModal isOpen={isLoginModalOpen} closeModal={closeLoginModal} />
        {warrantyAccessories !== null &&
          warrantyAccessories.accessories.map((acceaories: Accessory) => (
            <div
              onClick={() => handleAccessories(acceaories)}
              key={acceaories.id}
              // className='inner-accessories-container'
              className={`inner-accessories-container ${attachedAccessoriesList.some(
                (item: Accessory) => item.id === acceaories.id
              )
                  ? "selected"
                  : ""
                }`}
            >
              <div className="image-container">
                <Image
                  src={acceaories.image}
                  alt="Phone images"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                />
              </div>
              <div className="accessories-name-container">
                <div className="accessories-name">
                  <span>{acceaories.parent}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
      <div className="inner-header">
        <h3>How old is your device?</h3>
        <span>*Cover only manufacturer warranty (Mandatory To Select)</span>
      </div>
      <div className="warranty-container">
        {warrantyAccessories !== null &&
          warrantyAccessories.warranty.map((warranty: Warranty) => (
            <div
              key={warranty.id}
              onClick={() => handleWarranty(warranty)}
              // className='inner-warranty-container'
              className={`inner-warranty-container ${warrantyList.length > 0 && warrantyList[0].id === warranty.id
                  ? "selected"
                  : ""
                }`}
            >
              <div className="warranty-image-container">
                <Image
                  src={warranty.image}
                  alt="Phone images"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                />
              </div>
              <div className="warranty-name-container">
                <div className="warranty-name">
                  <span>{warranty.warranty}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
      <div className="next-container" onClick={checkPriceHandler}>
        <button disabled={isButtonDisabled} className={isButtonDisabled ? "disabled" : ""}>
          {pickupOrderState.loading ? (
            <span className="loader"></span>
          ) : (
            <span>Submit</span>
          )}
        </button>
      </div>
    </div>
  );
};
