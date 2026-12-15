import { logger } from "@/app/lib/logger";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getCitiesAction = async () => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/questionnaire/get_locations_for_weightage/`,
            {
                method: "GET",
                next: {
                    // revalidate: 3600,
                },
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/questionnaire/get_locations_for_weightage/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairCitiesAction = async () => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/questionnaire/get_repair_locations_for_weightage/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/questionnaire/get_repair_locations_for_weightage/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

