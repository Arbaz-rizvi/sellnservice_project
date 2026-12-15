// import { NextApiRequest, NextApiResponse } from "next";
// import { getToken } from "next-auth/jwt";
// import { updateUserInfoAction } from "./user_address";

// const secret = process.env.NEXTAUTH_SECRET;

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}


export const deleteUserAction = async (token: string, user_number: string, reason: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/delete_user/${user_number}/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    reason: reason,
                }),
            }
        )
        return res.json();

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const updateUserInfoAction = async (number: string, token: string, name: string, email: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/name_email_address_update/${number}/`,
            {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                }),
            }
        )
        const data = await res.json();
        return data;

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method !== "PUT") {
//     return res.status(405).json({ error: "Method not allowed" });
//   }

//   const token = await getToken({ req, secret });
//   if (!token || !token.accessToken || !token.phone_number) {
//     return res.status(401).json({ error: "Unauthorized" });
//   }

//   const { name, email } = req.body;

//   try {
//     const result = await updateUserInfoAction(
//       token.phone_number,
//       token.accessToken as string,
//       name,
//       email
//     );
//     return res.status(200).json({ success: true, data: result });
//   } catch (error: any) {
//     return res.status(500).json({ success: false, error: error.message });
//   }
// }
