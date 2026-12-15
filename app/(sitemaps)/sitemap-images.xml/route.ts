import { SitemapStream, streamToPromise } from "sitemap";
import { NextResponse } from "next/server";

const baseUrl = "https://www.sellnservice.com";

async function fetchImageRoutes() {
    const res = await fetch(
        "https://admin.sellnservice.com/api/v1/product-image-sitemap-routes/",
        {
            next: { revalidate: 3600 },
        }
    );

    if (!res.ok) {
        return [];
    }

    const data = await res.json();
    return data || [];
}

export async function GET() {
    const routes = await fetchImageRoutes();

    const sitemap = new SitemapStream({
        hostname: baseUrl,
    });

    routes.forEach((item: { url: string, image: string, title: string }) => {
        sitemap.write({
            url: item.url,

            img: [
                {
                    url: item.image,
                    title: item.title,
                },
            ],

            changefreq: "weekly",
            priority: 0.8,
        });
    });

    sitemap.end();

    const xml = await streamToPromise(sitemap);

    return new NextResponse(xml.toString(), {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}