import { logger } from "@/app/lib/logger";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const getMostSellingBrandProductAction = async (categorySlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/api/v1/catalogue/most_selling_model_with_cat_slug/${categorySlug}/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/api/v1/catalogue/most_selling_model_with_cat_slug/${categorySlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getBrandSeriesAction = async (brandSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/brands/nested/v2/${brandSlug}/`,
            { method: "GET" }
        );
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/brands/nested/v2/${brandSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};


export const getBrandCategoryAction = async (slug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `https://admin.sellnservice.com/api/v1/catalogue/get_product_series_with_slug/${slug}/`,
            { method: "GET" }
        );

        return res.json();
    } catch (error: unknown) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/get_product_series_with_slug/${slug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};


export const getBrandData = async (brandSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `https://admin.sellnservice.com/api/v1/brands/nested/v2/brand_list/${brandSlug}/`,
            {
                method: "GET",
            }
        );

        return res.json();
    } catch (error: unknown) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/brands/nested/v2/brand_list/${brandSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};
