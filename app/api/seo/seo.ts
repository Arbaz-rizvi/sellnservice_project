import { BlogMetaState, MetaState } from "@/app/states/seoState";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

export const seoMetaAction = async (categorySlug: string): Promise<MetaState> => {
    try {
        const res = await fetch(`${API_DOMAIN}/seo/metas/${categorySlug}`, {
            method: "GET",
            next: { revalidate: 3600 } ,
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch blogs: ${res.statusText}`);
        }

        const data = await res.json();
        return {
            result: data.result || undefined,
            success: true,
            error: null,
            loading: false,
        };
    } catch (error: unknown) {
        let errorMessage = "Something went wrong";

        if (error instanceof Error) {
            errorMessage = error.message;
        }

        return {
            result: undefined,
            success: false,
            error: errorMessage,
            loading: false,
        };
    }
};


export const seoBlogMetaAction = async (blogSlug: string): Promise<BlogMetaState> => {
    try {
        const res = await fetch(`${API_DOMAIN}/seo/blog_metas/${blogSlug}`, {
            method: "GET",
            cache: "no-store",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch blogs: ${res.statusText}`);
        }

        const data = await res.json();
        return {
            result: data.result || undefined,
            success: true,
            error: null,
            loading: false,
        };
    } catch (error: unknown) {
        let errorMessage = "Something went wrong";

        if (error instanceof Error) {
            errorMessage = error.message;
        }

        return {
            result: undefined,
            success: false,
            error: errorMessage,
            loading: false,
        };
    }
};
