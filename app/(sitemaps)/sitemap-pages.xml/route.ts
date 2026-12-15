import { NextResponse } from "next/server";

const BASE_URL = "https://www.sellnservice.com";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const staticPages = [
    "",
    "/about",
    "/contact",
    "/sell-phone",
    "/sell-laptop",
    "/sell-tablet",
    "/sell-watch",
    "/repair-phones",
    "/repair-tablets",
    "/privacy-policy",
    "/terms-condition",
    "/be-partner",
    "/our-story",
];

export async function GET() {
    let dynamicPages: string[] = [];

    try {
        const response = await fetch(
            `${API_URL}/dynamic-page-sitemap-routes/`,
            {
                next: {
                    revalidate: 3600, // Cache for 1 hour
                },
            }
        );

        if (response.ok) {
            const data = await response.json();
            dynamicPages = data.routes ?? [];
        }
    } catch (error) {
        console.error("Failed to fetch dynamic sitemap routes:", error);
    }

    // Remove duplicates
    const pages = [...new Set([...staticPages, ...dynamicPages])];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
    .map(
        (page) => `
<url>
    <loc>${BASE_URL}${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === "" ? "1.0" : "0.8"}</priority>
</url>`
    )
    .join("")}
</urlset>`;

    return new NextResponse(xml, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}