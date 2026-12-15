import Cookies from "js-cookie";
import { UserInfo } from "@/app/states/authState";

export const saveAuthData = (user_info: UserInfo | undefined) => {
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + 7); // Expires in 7 days

  // document.cookie = `authData=${JSON.stringify(user_info)}; expires=${expires}; path=/; SameSite=Strict; Secure`;
  // Store authentication data in cookies with expiration time
  Cookies.set("authUser", JSON.stringify(user_info), { expires: expirationDate, path: '/', sameSite: 'strict', secure: true });
};

export const getAuthData = () => {
  // Retrieve authentication data from cookies
  const authDataCookie = Cookies.get("authUser");
  return authDataCookie ? JSON.parse(authDataCookie) : null;
};

export const isAuthenticated = () => {
  const authData = getAuthData();
  // Check if authentication data exists and is valid (e.g., token not expired)
  return authData && authData.token ? true : false;
};