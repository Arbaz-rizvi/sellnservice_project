// app/api/auth/signout.ts (or pages/api/auth/signout.ts)
import { getServerSession } from "next-auth";
import { NextApiRequest, NextApiResponse } from 'next';
import { authOptions } from "./[...nextauth]/option";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const session = await getServerSession(authOptions);

    if (session) {
        // Clear session cookies manually
        res.setHeader("Set-Cookie", [
            `__Secure-next-auth.session-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Secure; SameSite=Lax`,
        ]);
    }
    res.writeHead(302, { Location: "/" }); // Redirect after logout
    res.end();
}
