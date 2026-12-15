const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}



export const getExcitingOfferAction = async () => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/exciting_offer_list/`,
            {
                method: "GET",
                next: {
                    revalidate: 3600,
                },
            },
            
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}