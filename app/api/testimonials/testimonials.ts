
interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getTestimonialsAction = async () => {
    try {
        const res = await fetch(
            `https://buybackart.com/api/v1/testimonials/`,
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
