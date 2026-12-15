// app/sitemap-index.xml/route.ts

import { NextResponse } from "next/server";

const BASE_URL = "https://www.sellnservice.com";

export async function GET() {
    const today = new Date().toISOString();

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

<sitemap>
<loc>${BASE_URL}/sitemap-pages.xml</loc>
<lastmod>${today}</lastmod>
</sitemap>

<sitemap>
<loc>${BASE_URL}/sitemap-brands.xml</loc>
<lastmod>${today}</lastmod>
</sitemap>

<sitemap>
<loc>${BASE_URL}/sitemap-products.xml</loc>
<lastmod>${today}</lastmod>
</sitemap>

<sitemap>
<loc>${BASE_URL}/sitemap-images.xml</loc>
<lastmod>${today}</lastmod>
</sitemap>

<sitemap>
<loc>${BASE_URL}/sitemap-blogs.xml</loc>
<lastmod>${today}</lastmod>
</sitemap>

</sitemapindex>`;

    return new NextResponse(xml, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}