const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getStateCityAction = async () => {
    try {
        const res = await fetch(
           
            
            `${API_DOMAIN}/fixtures/state_and_cities/`,
            {
                method: "GET", headers: {
                    "Content-Type": "application/json",
                }
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairStateCityAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/fixtures/repair_state_and_cities/`,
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

export const getBannerAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/fixtures/banners/`,
            {
                method: "GET",
                // next: {
                //     revalidate: 3600,
                // }, 
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}
