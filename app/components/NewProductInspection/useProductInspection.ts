// useProductInspection.ts

import { useEffect, useRef, useState } from "react";
import { updateDeviceReport } from "./inspection.utils";
import { createPickupOrder } from "./inspection.service";
import { Accessory, PickupOrderState, VariantResponse, Warranty } from "@/app/states/orderState";
import { DeviceReport } from "@/app/states/questionnaireState";
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from "@/app/states/deviceConfig";
import { ParentQuestion } from "@/app/states/deviceReportState";
import { Session } from "next-auth";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const useProductInspection = (product: VariantResponse, session: Session, router: AppRouterInstance) => {
  const [step, setStep] = useState(0);
  const [parent, setParent] = useState<DeviceReport[]>([]);
  const [warrantyList, setWarrantyList] = useState<Warranty[] | []>([]);
  const [attachedAccessoriesList, setAttachedAccessoriesList] = useState<Accessory[] | []>([]);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedConfig, setSelectedConfig] = useState<(Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[]>([])
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isLaptopConfigOpen, setIsLaptopnConfigOpen] = useState<boolean>(false)
  const [isSameIMEI, setIsSameIMEI] = useState<boolean>(false);

  const previousSession = useRef(session);

  const [pickupOrderState, setPickupOrderState] = useState<PickupOrderState>({
    pickup_order: undefined,
    success: false,
    loading: false,
    error: null,
    isOrderIncomplete: false,
  });

  // 🔹 extracted logic
  const handleButtonClick = (device_question: ParentQuestion, if_yes: boolean) => {
    setParent((prev) =>
      updateDeviceReport(prev, device_question, if_yes)
    );
  };

  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);

  // 🔹 API logic
  const checkPriceHandler = async () => {
    if (!session) {
      openLoginModal();
      return;
    }

    setPickupOrderState((prev) => ({ ...prev, loading: true }));

    try {
      const response = await createPickupOrder({
        enhancedPrice: product.variant.price!,
        product,
        selectedCity,
        parent,
        accessories: attachedAccessoriesList,
        warranty: warrantyList,
        config: selectedConfig,
        token: session.accessToken,
        has_same_imei: isSameIMEI
      });

      // Staff user (No order created)
      if (session.user.is_staff === true) {
        sessionStorage.setItem(
          "pricePreview",
          JSON.stringify(response.staff_evaluation)
        );

        setPickupOrderState((prev) => ({
          ...prev,
          success: true,
          loading: false,
          error: null,
        }));

        router.push("/sell-now-preview");
        return;
      }

      // Normal user (Order created)
      if (session.user.is_staff === false) {
        setPickupOrderState({
          pickup_order: response.pickup_order,
          success: true,
          loading: false,
          error: null,
          isOrderIncomplete: false,
        });

        window.dispatchEvent(new Event("storage"));
        // router.push(`/confirm-order/${response.pickup_order.id}`);
        router.push(`/sell-now/${response.pickup_order.id}`);
      } else {
        setPickupOrderState((prev) => ({
          ...prev,
          success: false,
          loading: false,
        }));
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
    if (product && product.product.category_slug == "sell-laptops") {

      setIsLaptopnConfigOpen(true);
    }
  }, [product]);

  // 🔹 side effect
  useEffect(() => {
    if (session && !previousSession.current && parent.length > 0) {
      checkPriceHandler();
    }
    previousSession.current = session;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  return {
    step,
    setStep,
    parent,
    setParent,
    handleButtonClick,
    warrantyList,
    setWarrantyList,
    attachedAccessoriesList,
    setAttachedAccessoriesList,
    setSelectedCity,
    selectedConfig,
    setSelectedConfig,
    isLoginModalOpen,
    openLoginModal,
    closeLoginModal,
    checkPriceHandler,
    isLaptopConfigOpen,
    setIsLaptopnConfigOpen,
    loading: pickupOrderState.loading,
    setIsSameIMEI,
    isSameIMEI,
  };
};