const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const addNewUserAddressAction = async (userId: number, token: string, userAddress: string, street: string, landmark: string, state: string, city: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/add_user_address/${userId}/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: userAddress,
                    street: street,
                    landmark: landmark,
                    state: state,
                    city: city,
                }),
            }
        )
        const data = await res.json();
        return data;

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getuserAddressAction = async (token: string, number: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/get_user_address/${number}/`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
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


export const deleteAddressAction = async (token: string, addressId: number, userId: number) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/delete_user_address/${addressId}/${userId}`,
            {
                method: "DELETE",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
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