const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const createSubscriptionAction = async (email: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/contact_us/create_subscription/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                }),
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

