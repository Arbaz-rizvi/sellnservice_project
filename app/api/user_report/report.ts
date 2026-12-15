

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const create_user_report = async (name: string, email: string, user_feedback: string) => {
    
    try {
        const res = await fetch(
            `${API_DOMAIN}/user_report/create_user_report/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    user_feedback: user_feedback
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