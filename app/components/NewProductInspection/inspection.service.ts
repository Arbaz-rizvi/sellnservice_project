// inspection.service.ts


import { createOrderAction } from "@/app/api/order/orders";
import { CreateOrderPayload } from "./inspection.types";

export const createPickupOrder = async ({
  enhancedPrice,
  product,
  selectedCity,
  parent,
  accessories,
  warranty,
  config,
  token,
  has_same_imei,
}: CreateOrderPayload) => {
  return await createOrderAction(
    enhancedPrice,
    selectedCity,
    parent,
    accessories,
    warranty,
    product.product.id,
    product.variant.id,
    config,
    token,
    has_same_imei
  );
};