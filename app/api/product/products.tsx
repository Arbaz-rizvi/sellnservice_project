import { logger } from "@/app/lib/logger";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}

interface SearchProductParams {
    page: number;
    name: string;
}

interface SearchCategoryProductParams {
    page: number;
    name: string;
    categorySlug: string;
}

interface SearchBrandCategoryProductParams {
    page: number;
    name: string;
    categorySlug: string;
    brandSlug: string;
}

export const getProductListAction = async (categorySlug: string, brandSlug: string, pageNumber: number) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/get_product_list/?brand=${brandSlug}&category=${categorySlug}&page=${pageNumber}`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/get_product_list/?brand=${brandSlug}&category=${categorySlug}&page=${pageNumber}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getTopAppleAction = async () => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/top_apple_products/`,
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
            api: `/catalogue/top_apple_products/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getProductBySlugAction = async (categorySlug: string, productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/dynamic_resolver_slug/?category=${categorySlug}&slug=${productSlug}`,
            {
                // cache: "no-store", 
                method: "GET",
            }
        );

        return res.json();
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/dynamic_resolver_slug/?category=${categorySlug}&slug=${productSlug}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};

export const getProductBySlugAction2 = async (categorySlug: string, productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/dynamic_resolver_slug_2/?category=${categorySlug}&slug=${productSlug}&page=1`,
            {
                cache: "no-store",
                method: "GET",
            }
        );
        return res.json();
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/dynamic_resolver_slug_2/?category=${categorySlug}&slug=${productSlug}&page=1`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};

export const getProductVariantBySlugAction = async (categorySlug: string, variantSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/product_variant_details/${variantSlug}/?category=${categorySlug}`,
            {
                cache: "no-store", // 🔥 IMPORTANT
                method: "GET",
            }
        );

        return res.json();
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/product_variant_details/${variantSlug}/?category=${categorySlug}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};


export const getProductVariantNewBySlugAction = async (variantSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/product_variant_details_new/${variantSlug}/`,
            {
                cache: "no-store", // 🔥 IMPORTANT
                method: "GET",
            }
        );

        return res.json();
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/product_variant_details_new/${variantSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};

export const getRepairBySlugAction = async (categorySlug: string, productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_catalogue/dynamic_repapir_resolver_slug?category=${categorySlug}&slug=${productSlug}`,
            {
                cache: "no-store", // 🔥 IMPORTANT
                method: "GET",
            }
        );

        return res.json();
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_catalogue/dynamic_repapir_resolver_slug?category=${categorySlug}&slug=${productSlug}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
};

export const getRepairProductListAction = async (categorySlug: string, brandSlug: string, pageNumber: number) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_catalogue/get_repair_product_list/?brand=${brandSlug}&category=${categorySlug}&page=${pageNumber}`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_catalogue/get_repair_product_list/?brand=${brandSlug}&category=${categorySlug}&page=${pageNumber}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getProductDetailAction = async (productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/product_details_with_slug/${productSlug}/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/product_details_with_slug/${productSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairProductColorAction = async (productSlug: string) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_catalogue/get_product_color_with_slug/${productSlug}/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_catalogue/get_product_color_with_slug/${productSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getRepairProductAttachedServiceAction = async (productSlug: string) => {
    const start = Date.now();
    try {
        const res = await fetch(
            `${API_DOMAIN}/repair_catalogue/get_product_service_with_slug/${productSlug}/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/repair_catalogue/get_product_service_with_slug/${productSlug}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getProductWarrantyAccessoriesAction = async (category: number, productId: number) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/product_warranty_accesspries/${category}/${productId}/`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/product_warranty_accesspries/${category}/${productId}/`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const searchProductAction = async (params: SearchProductParams) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/search_product/?page=${params.page}&search=${params.name}`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/search_product/?page=${params.page}&search=${params.name}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const searchCategoryProductAction = async (params: SearchCategoryProductParams) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/search_category_product/${params.categorySlug}/?page=${params.page}&search=${params.name}`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/search_category_product/${params.categorySlug}/?page=${params.page}&search=${params.name}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const searchBrandCategoryProductAction = async (params: SearchBrandCategoryProductParams) => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/catalogue/search_category_brand_product/${params.categorySlug}/${params.brandSlug}/?page=${params.page}&search=${params.name}`,
            { method: "GET" }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/catalogue/search_category_brand_product/${params.categorySlug}/${params.brandSlug}/?page=${params.page}&search=${params.name}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

