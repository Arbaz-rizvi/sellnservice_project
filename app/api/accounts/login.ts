import { UserInfoState } from "@/app/states/authState";
import { saveAuthData } from "./auth";

const API_DOMAIN = process.env.NEXT_PUBLIC_API_URL || "https://admin.sellnservice.com/api/v1";

interface CustomError extends Error {
    response?: {
        data: {
            detail: string;
        };
    };
}

interface CreateUserFormFields {
    phone_number: string;
    name: string;
    password: string;
    email: string;
}

export const loginPinAction = async (phone_number: string, password: string) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/login/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone_number: phone_number,
                    password: password,
                }),
            }
        )

        const data: UserInfoState = await res.json();
        if (res.status === 200) {
            saveAuthData(data.user_info)
        }

        return data;

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const sentOtpAction = async (phone_number: string, setOtpSent: React.Dispatch<React.SetStateAction<boolean>>, setIsUserValid: React.Dispatch<React.SetStateAction<boolean>>, setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>) => {
    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/send_otp_to_mobile/${phone_number}/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                }
            }
        )
        const data = await res.json();

        if (res.status === 200 && data && data.detail === "number is not registered, initialte the registration") {
            setIsUserValid(true);
        }
        else if (res.ok) {
            setOtpSent(true);
        }

        else {
            console.error("Error sending OTP:", data);
            setErrorMessage(data.detail || "Failed to send OTP. Please try again.");
        }

        return data;

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}


export const verifyOtpAction = async (data: CreateUserFormFields, setIsSignupSuccess: React.Dispatch<React.SetStateAction<boolean>>, setIsUserValid: React.Dispatch<React.SetStateAction<boolean>>, setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>) => {


    const normalizedPhone = data.phone_number.startsWith("0")
        ? data.phone_number.slice(1)
        : data.phone_number;

    try {
        const res = await fetch(
            `${API_DOMAIN}/accounts/sign_up_send_otp/`,
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone_number: normalizedPhone,
                    password: data.password,
                    name: data.name,
                    email: data.email
                }),
            }
        )
        const resData = await res.json();

        if (res.status === 200) {
            setIsUserValid(true);
            setIsSignupSuccess(true);
        }

        else {
            setIsUserValid(true);
            setErrorMessage(resData.detail || "Failed to send OTP. Please try again.");
            
        }
        return resData;

    } catch (error) {
        const customError = error as CustomError;
        return customError.response && customError.response.data.detail
            ? customError.response.data.detail
            : customError.message
    }
}

