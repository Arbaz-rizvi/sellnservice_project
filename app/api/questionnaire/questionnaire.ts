const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getQuestionActions = async (productId: string, productCatId: string, prodctBrandId: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/questionnaire/get_special_questions/${productId}/${productCatId}/${prodctBrandId}/`,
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