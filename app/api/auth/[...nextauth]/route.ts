// app/api/[...nextauth]/route.ts
// import { NextApiRequest, NextApiResponse } from 'next';
// import NextAuth from 'next-auth';
// import { authOptions } from './option';

// Handle GET and POST for NextAuth
// export const GET = (req: NextApiRequest, res: NextApiResponse) => NextAuth(req, res, authOptions);
// export const POST = (req: NextApiRequest, res: NextApiResponse) => NextAuth(req, res, authOptions);


import NextAuth from "next-auth";
import { authOptions } from "./option";

// ✅ NextAuth expects only one argument in App Router
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
