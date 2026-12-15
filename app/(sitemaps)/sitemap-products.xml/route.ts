import { SitemapStream, streamToPromise } from "sitemap";
import { NextResponse } from "next/server";

const baseUrl = "https://www.sellnservice.com";

async function fetchDynamicRoutes(): Promise<string[]> {
    try {
        const res = await fetch("https://admin.sellnservice.com/api/v1/product-sitemap-routes/", {
            next: { revalidate: 3600 }, // cache for 1h (optional)
        });

        if (!res.ok) {
            console.error("❌ Failed to fetch dynamic routes:", res.statusText);
            return [];
        }

        const data = await res.json();
        return data.routes || [];
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.error("❌ Error fetching dynamic routes:", err.message);
        } else {
            console.error("❌ Unknown error fetching dynamic routes:", err);
        }
        return [];
    }
}

export async function GET() {
    const dynamicRoutes = await fetchDynamicRoutes();
    const allRoutes = [...dynamicRoutes];

    const sitemapStream = new SitemapStream({ hostname: baseUrl });

    allRoutes.forEach((route) => {
        sitemapStream.write({ url: route, changefreq: "daily", priority: 0.8 });
    });

    sitemapStream.end();

    const sitemap = await streamToPromise(sitemapStream);

    return new NextResponse(sitemap.toString(), {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
