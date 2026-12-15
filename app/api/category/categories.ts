import { logger } from "@/app/lib/logger";


const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getCategoryAction = async () => {
    const start = Date.now();

    try {

        const res = await fetch(
            `${API_DOMAIN}/categories/`,
            {
                method: "GET", next: {
                    revalidate: 3600,
                },
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: "/categories/",
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairCategoryAction = async () => {
    const start = Date.now();
    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_categories/`,
            {
                method: "GET", next: {
                    revalidate: 3600,
                },
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: "/repair_categories/",
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getCategoryBrandAction = async (categorySlug: string) => {
    const start = Date.now();
    try {
        
        const res = await fetch(
            `${API_DOMAIN}/categories/nested/v2/${categorySlug}/`,
            {
                method: "GET", next: {
                    revalidate: 3600,
                },
            }
        )
        
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/categories/nested/v2/${categorySlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairCategoryBrandAction = async (categorySlug: string) => {
    const start = Date.now();
    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_categories/nested/v2/${categorySlug}/`,
            { method: "GET", next: { revalidate: 3600 } }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Repair Category Brand API Failed", {
            api: `/repair_categories/nested/v2/${categorySlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

