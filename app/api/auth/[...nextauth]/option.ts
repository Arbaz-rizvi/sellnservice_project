import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        phone_number: { label: "Phone Number", type: "text" },
        password: { label: "Password", type: "password" },
        otp: { label: "OTP", type: "otp" },
        name: { label: "Name", type: "name" },
        email: { label: "Email", type: "email" },
        signedUpUser: { label: "Signed Up User", type: "text" },
      },
      async authorize(credentials) {
        const { phone_number, password, otp, signedUpUser } = credentials || {};
        let res: Response | undefined;

        try {

          if (signedUpUser === "true") {

            res = await fetch(`${API_DOMAIN}/accounts/verify_signup_otp/`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                phone_number: phone_number,
                otp: otp,
              }),
            });
          }

          else if (password) {
            res = await fetch(`${API_DOMAIN}/accounts/login/`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                phone_number: phone_number,
                password: password,
              }),
            });
          }
          else if (otp) {
            res = await fetch(`${API_DOMAIN}/accounts/login_with_otp/${phone_number}/${otp}/`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
            });
          }

          const data = await res?.json();
          if (res?.ok && data.user_info) {
            const { access, refresh, id, name, phone_number, email, is_staff, is_superuser } = data.user_info;

            return {
              id,
              name,
              email,
              phone_number,
              is_staff,
              is_superuser,
              accessToken: access,
              refreshToken: refresh,
            };
          }

          throw new Error(data.detail || "Invalid credentials");
        } catch (error) {
          if (error instanceof Error) {
            // Narrowed down to Error type
            throw new Error(error.message || "An error occurred during login");
          }
          // For unknown errors, throw a generic error
          throw new Error("An unexpected error occurred during login");
        }
      },
    }),
  ],
  pages: {
    signIn: "/",
    error: "/api/error",
  },
  callbacks: {
    // Add tokens to the JWT
    async jwt({ token, user, trigger }) {
      
      if (trigger === "update") {
        // Fetch latest user info from Django
        const res = await fetch(`${API_DOMAIN}/accounts/get_user_info/`, {
          headers: {
            Authorization: `Bearer ${token.accessToken}`,
          },
        });
        
        const data = await res.json();
        if (data) {
          token.name = data.name;
          token.email = data.email;
          token.phone_number = data.phone_number;
          token.is_staff = data.is_staff;
          token.is_superuser = data.is_superuser;
        }
      }
      if (user) {
        token.id = user.id as number;
        token.name = user.name;
        token.email = user.email;
        token.is_staff = user.is_staff;
        token.is_superuser = user.is_superuser;
        token.phone_number = user.phone_number;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }
      return token;
    },
    // Add tokens to the session
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.name = token.name;
      session.user.email = token.email;
      session.user.is_staff = token.is_staff;
      session.user.is_superuser = token.is_superuser;
      session.user.phone_number = token.phone_number;
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt", // Use JWT for session management
    maxAge: 24 * 60 * 60, // Session expires after 24 hours
  },
}
