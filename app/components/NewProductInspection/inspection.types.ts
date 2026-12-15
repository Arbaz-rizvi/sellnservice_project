// inspection.types.ts

import { Accessory, VariantResponse, Warranty } from "@/app/states/orderState";
import { Session } from "next-auth";
import { Router } from "next/router";
import { DeviceReport } from "@/app/states/questionnaireState";
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from "@/app/states/deviceConfig";



export type Step = 0 | 1 | 2 | 3 | 4 | 5;

export interface UseProductInspectionProps {
  product: VariantResponse;
  session: Session;
  router: Router;
}

export interface CreateOrderPayload {
  enhancedPrice: number;
  product: VariantResponse;
  selectedCity: string | null;
  parent: DeviceReport[];
  accessories: Accessory[];
  warranty: Warranty[];
  config: (Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[];
  token: string;
  has_same_imei: boolean;
}