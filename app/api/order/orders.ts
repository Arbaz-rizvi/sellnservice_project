import { logger } from "@/app/lib/logger";
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from "@/app/states/deviceConfig";
import { Accessory, AttachedService, Warranty } from "@/app/states/productState";
import { DeviceReport } from "@/app/states/questionnaireState";
import { encryptData } from "@/app/utils/encryption";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}

export interface updateOrderParams {
    id: string;
    referralCode: string | null;
    address: string;
    street: string;
    landmark: string;
    total: number;
    mrp: number;
    state: string;
    city: string;
    date: string;
    time: string;
    payOption: string;
    token: string;
}

export interface repairUpdateOrderParams {
    id: string;
    referralCode: string | null;
    address: string;
    street: string;
    landmark: string;
    total?: number | null;
    mrp?: number | null;
    state: string | null;
    city: string | null;
    date: string;
    time: string;
    payOption: string | null;
    token: string;
}

export const getOrderInitAction = async (pid: number, vid: number, categorySlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/order_init/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: pid,
                    variantId: vid,
                    category_slug: categorySlug
                }),
            }
        )
        const data = await res.json();
        localStorage.setItem("ord", encryptData(data.order_details));
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/order_init/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairOrderInitAction = async (pid: number, vid: number, categorySlug: string, productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/repair_order_init/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: pid,
                    colorId: vid,
                    repair_category_slug: categorySlug,
                    repair_product_slug: productSlug
                }),
            }
        )
        const data = await res.json();
        // localStorage.setItem("r_ord", btoa(JSON.stringify(data.repair_order_details)));
        localStorage.setItem("r_ord", encryptData(data.repair_order_details));
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/repair_order_init/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const createOrderAction = async (
    mrp: number,
    city: string | null,
    device_defects: DeviceReport[] | [],
    accessories: Accessory[] | [],
    warranty: Warranty[] | [],
    orderId: number, orderVarId:
        number,
    selectedConfig: (Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[],
    token: string,
    has_same_imei: boolean

) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/create_new_incomplete_order/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    "id": orderId,
                    "variant_id": orderVarId,
                    "mrp": mrp,
                    "city": city,
                    "deviceReport": device_defects.length > 0 ? device_defects : null,
                    "accessories": accessories.length > 0 ? accessories : null,
                    "laptop_extras": selectedConfig.length > 1 ? selectedConfig : null,
                    "warranty": warranty.length > 0 ? warranty : null,
                    "has_same_imei": has_same_imei
                }),
            }
        )
        const data = await res.json();
        // localStorage.setItem("incompleteOrder", btoa(JSON.stringify(data.pickup_order)));

        // localStorage.setItem("incompleteOrder", encryptData(data.pickup_order));
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/create_new_incomplete_order/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const createRepairOrderAction = async (
    total: number,
    services: AttachedService[] | [],
    repairProdId: number,
    repairProdColorId: number,
    // selectedConfig: (Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[],
    token: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/create_incomplete_repair_order/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    "id": repairProdId,
                    "color_id": repairProdColorId,
                    "total": total,
                    "repair_services": services.length > 0 ? services : null,
                    // "laptop_extras": selectedConfig.length > 1 ? selectedConfig : null,
                }),
            }
        )
        const data = await res.json();
        // localStorage.setItem(
        //     "incompleteRepairOrder",
        //     btoa(JSON.stringify(data.repair_pickup_order))
        // );
        localStorage.setItem("incompleteRepairOrder", encryptData(data.repair_pickup_order));
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/create_incomplete_repair_order/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const cancelOrderAction = async (
    orderParams: { id: string, reason: string, token: string }) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/cancel_order/${orderParams.id}/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${orderParams.token}`,
                },
                body: JSON.stringify({
                    reason: orderParams.reason,
                }),
            }
        )
        const data = await res.json();
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `pickuporders/cancel_order/${orderParams.id}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const orderUpdateAction = async (
    orderParams: updateOrderParams) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/update_new_order/${orderParams.id}/`,
            {
                method: "PATCH",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${orderParams.token}`,
                },
                body: JSON.stringify({
                    refferalCode: orderParams.referralCode,
                    address: orderParams.address,
                    street: orderParams.street,
                    landmark: orderParams.landmark,
                    state: orderParams.state,
                    city: orderParams.city,
                    date: orderParams.date,
                    time: orderParams.time,
                    payOption: orderParams.payOption,
                    total: orderParams.total ?? orderParams.total,
                    mrp: orderParams.mrp ?? orderParams.mrp
                }),
            }
        )
        const data = await res.json();
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/update_new_order/${orderParams.id}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const repairOrderUpdateAction = async (
    orderParams: repairUpdateOrderParams) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/update_repair_order/${orderParams.id}/`,
            {
                method: "PATCH",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${orderParams.token}`,
                },
                body: JSON.stringify({
                    refferalCode: orderParams.referralCode,
                    address: orderParams.address,
                    street: orderParams.street,
                    landmark: orderParams.landmark,
                    state: orderParams.state,
                    city: orderParams.city,
                    date: orderParams.date,
                    time: orderParams.time,
                    payOption: orderParams.payOption,
                    total: orderParams.total ?? orderParams.total,
                }),
            }
        )
        const data = await res.json();
        return data;

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/update_repair_order/${orderParams.id}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getUserOrdersAction = async (token: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/get_user_orders/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/get_user_orders/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getUserRepairOrdersAction = async (token: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/get_repair_orders/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/get_repair_orders/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getUserOrdersDetailAction = async (token: string, orderId: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/get_order_details/${orderId}/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/get_order_details/${orderId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getOrderPriceAction = async (token: string, orderId: string, city: string | undefined) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/calc_device_price/${orderId}/?city=${city}`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/calc_device_price/${orderId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getOrderDeviceReportAction = async (token: string, orderId: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/pickuporders/get_order_report/${orderId}/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/pickuporders/get_order_report/${orderId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getRepairDeviceOrderReportAction = async (token: string, orderId: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/get_repair_device_report/${orderId}/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },

        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/get_repair_device_report/${orderId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairOrderDeviceReportDetailAction = async (token: string, orderId: string, phone: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_pickuporders/get_repair_order_details/${phone}/${orderId}/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                }
            },
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_pickuporders/get_repair_order_details/${phone}/${orderId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}
