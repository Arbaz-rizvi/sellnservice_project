import { logger } from "@/app/lib/logger";
import { BlogListState } from "@/app/states/blogState";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";


interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}

export const getBlogAction = async (): Promise<BlogListState> => {
    const start = Date.now();

    try {
        const res = await fetch(`${API_DOMAIN}/blogs/`, {
            method: "GET",
            next: {
                revalidate: 3600,
            },

        });

        if (!res.ok) {
            throw new Error(`Failed to fetch blogs: ${res.statusText}`);
        }

        const data = await res.json();
        return {
            blogs: data.blogs || [],
            success: true,
            error: null,
            loading: false,
        };
    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: "/blogs/",
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return {
            blogs: [],
            success: false,
            error:
                customError.response?.data?.detail ??
                customError.message,
            loading: false,
        };
    };
}



export const getBlogListAction = async () => {
    const start = Date.now();

    try {

        const res = await fetch(
            `${API_DOMAIN}/blogs/blog_list`,
            {
                method: "GET",
                cache: "no-store",
                headers: {
                    "Content-Type": "application/json",
                }
            }
        )

        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: "/blogs/blog_list",
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const getBlogDetailsAction = async (slug: string) => {
    const start = Date.now();

    try {

        const res = await fetch(
            `${API_DOMAIN}/blogs/${slug}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            }
        )

        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/blogs/${slug}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getDynamicPage = async (slug: string) => {
    const start = Date.now();

    try {

        const res = await fetch(
            `${API_DOMAIN}/dynamic_page/get_dynamic_page_data/${slug}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            }
        )

        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        logger.error("Category API Failed", {
            api: `/dynamic_page/get_dynamic_page_data/${slug}`,
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

export const getDynamicAllPageDataAction = async () => {
    const start = Date.now();

    try {
        const res = await fetch(
            `${API_DOMAIN}/dynamic_page/get_dynamic_all_page_data/`,
            {

                method: "GET",
                next: {
                    revalidate: 3600,
                },
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return res.json();

    } catch (error) {
        const customError = error as CustomError;

        logger.error("Dynamic Page API Failed", {
            api: "/dynamic_page/get_dynamic_all_page_data/",
            method: "GET",
            duration_ms: Date.now() - start,
            error: customError.message,
        });

        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message;
    }
};