const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getRamListAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/ram_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getHddListAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/hard_disk_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getScreenListAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/screen_size_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getProcessorListAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/processor_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getGraphicsCardListAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/graphic_card_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getModalYearAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/model_year_list/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getDeviceConfigAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/laptopextras/get_laptop_config/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


