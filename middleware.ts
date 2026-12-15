import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const protectedRoutes = [
    "/profile",
    "/address-details",
    "/order-update",
    "/confirm-orders",
    "/confirm",
    "/success",
    "/sell-now",
    "/sell-now-preview",
];

export async function middleware(request: NextRequest) {
    const token = await getToken({ req: request });

    const isProtectedRoute = protectedRoutes.some((route) =>
        request.nextUrl.pathname.startsWith(route)
    );

    if (!token && isProtectedRoute) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/profile/:path*",
        "/address-details/:path*",
        "/order-update/:path*",
        "/confirm-orders/:path*",
        "/confirm/:path*",
        "/success/:path*",
        "/sell-now/:path*",
        "/sell-now-preview/:path*",
    ],
};