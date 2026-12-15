import { UserAddress } from "./userState";

export type UserOrderList = {
  id: string;
  product: string;
  status: string;
  prod_image: string;
  timestamp: string;
  schedualed_date: string | null;
};

export type UserRepairOrderList = {
  id: string;
  repair_product: string;
  status: string;
  timestamp: string;
  schedualed_date: string | null;
};

export type PickupOrder = {
  id: string;
  user: string;
  email: string;
  phone_number: string;
  product: string;
  prod_category: string;
  prod_id: number;
  prod_image: string;
  variant: string;
  final_price: number;
  status: string;
  timestamp: Date;
  updated: Date;
  city: string;
};

export type RepairPickupOrder = {
  id: string;
  user: string;
  email: string;
  phone_number: string;
  repair_product: string;
  repair_prod_category: string;
  repair_prod_id: number;
  repair_prod_image: string;
  color: string;
  service_price: number;
  status: string;
  timestamp: Date;
  updated: Date;
  city: string;
};

export type UpdatePickupOrder = {
  id: string;
  user: string;
  email: string;
  phone_number: string;
  assigned_to: string;
  assigned_executive_number: string;
  product: string;
  prod_image: string;
  variant: string;
  market_retail_price: number;
  auto_evaluated_price: number;
  final_price: number;
  used_refferal_code: string;
  pick_up_location: string;
  state: string;
  city: string;
  status: string;
  schedualed_date: string;
  time_slot: string;
  preffered_payment_option: string;
  timestamp: Date;
  updated: Date;
  warranty: string;
};

export type RepairUpdatePickupOrder = {
  id: string;
  user: string;
  email: string;
  phone_number: string;
  assigned_to: string;
  assigned_executive_number: string;
  repair_product: string;
  repair_prod_image: string;
  color: string;
  repair_evaluated_price: number;
  service_price: number;
  used_refferal_code: string;
  pick_up_location: string;
  state: string;
  city: string;
  status: string;
  schedualed_date: string;
  time_slot: string;
  preffered_payment_option: string;
  timestamp: Date;
  updated: Date;
};

export type RepairDevicePickupOrder = {
  id: string;
  user: string;
  email: string;
  phone_number: string;
  assigned_to: string;
  assigned_executive_number: string;
  repair_product: string;
  repair_prod_image: string;
  repair_prod_id: string;
  color: string;
  color_id: string;
  repair_evaluated_price: number;
  service_price: number;
  used_refferal_code: string;
  pick_up_location: string;
  state: string;
  city: string;
  status: string;
  schedualed_date: string;
  time_slot: string;
  preffered_payment_option: string;
  timestamp: Date;
  updated: Date;
};


export type Warranty = {
  id: number,
  warranty: string,
  image: string,
  weightage: number
}

export type Accessory = {
  id: number,
  parent: string,
  image: string,
  product: string;
  weightage: number
}

export type Location = {
  id: number;
  name: string;
  weightage: number;
  image: string;
  add: boolean;
};

export type Order = {
  id: number;
  product: string;
  prod_category: number;
  variant: string;
  prod_category_slug: string;
  prod_brand_id: number;
  prod_id: string;
  var_id: string;
  prod_image: string;
  market_retail_price: string;
  brand_title: string,
  brand_slug: string,
  cat_title: string,
  prod_slug: string
};

export type RepairOrder = {
  id: number;
  color: string;
  color_id: string;
  repair_prod_slug: string;
  repair_prod_brand_id: number;
  repair_prod_category: number;
  repair_prod_category_slug: string;
  repair_prod_id: string;
  repair_prod_image: string;
  repair_product: string;
};

export type RepairOrderInit = {
  id: number;
  repair_product: string;
  repair_prod_category: number;
  color: string;
  repair_prod_category_slug: string;
  repair_prod_brand_id: number;
  repair_prod_id: string;
  color_id: string;
  repair_prod_image: string;
};


export type DetailsOrder = {
  id: number;
  user: string;
  email: string;
  phone_number: string;
  assigned_to: string;
  assigned_executive_number: string;
  product: string;
  prod_id: string;
  prod_image: string;
  variant: string;
  var_id: string;
  market_retail_price: number;
  auto_evaluated_price: number;
  final_price: number;
  used_refferal_code: string;
  pick_up_location: string;
  state: string;
  city: string;
  status: string;
  schedualed_date: string;
  time_slot: string;
  preffered_payment_option: string;
  timestamp: string;
  updated: string;
  warranty: string;
};

export type ChildQuestion = {
  id: number;
  question_of_subquestion: string;
  image: string;
  weightage: number;
  subsection_category: number;
  selected: boolean
}

export type DeviceRepairReport = {
  id: number;
  name: string;
  price: number;
  service_image: string;
}

export type ServiceReport = {
  id: number,
  product_image: string;
  product_name: string;
  product_color: string;
  question: string;
  price: number;
  repair_service: DeviceRepairReport[]
  repair_laptop_config_report: null;
  attachedLocation: null;
}

export type Report = {
  parentId: number,
  question: string,
  child: ChildQuestion[] | [],
  weightage: number
}


export type DeviceReport = {
  id: number;
  report: Report[] | [];
  accessories: Accessory[];
  warranty: Warranty[];
  attachedLocation: Location[]
  laptop_config_report: []
};


export type DeviceRepairReportDetails = {
  user_address: UserAddress[];
  report: ServiceReport;
  success?: boolean;
  loading: boolean;
  error: string | null;
};


export type OrderState = {
  order_details: Order | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
};

export const OrderInitialState: OrderState = {
  order_details: undefined,
  loading: false,
  error: null,
};

export type PickupOrderState = {
  pickup_order: PickupOrder | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
  isOrderIncomplete: boolean;
};

export type RepairPickupOrderState = {
  repair_pickup_order: RepairPickupOrder | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
  isRepairOrderIncomplete: boolean;
};

export type UpdatePickupOrderState = {
  update_pickup_order: UpdatePickupOrder | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
};

export type RepairUpdatePickupOrderState = {
  update_repair_pickup_order: RepairUpdatePickupOrder | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
};

export type UserOrderState = {
  order_details: UpdatePickupOrder | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
};

export type OrderDeviceDetailsState = {
  order_details: DetailsOrder | undefined;
  device_report: DeviceReport | undefined;
  success?: boolean;
  loading: boolean;
  error: string | null;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  image: string;
  brand_id: number;
  brand_slug: string;
  brand_title: string;
  category_slug: string;
  category_title: string;
};

export type Variant = {
  id: number;
  name: string;
  price: number;
};

export type VariantResponse = {
  type: "variant";
  product: Product;
  variant: Variant;
};