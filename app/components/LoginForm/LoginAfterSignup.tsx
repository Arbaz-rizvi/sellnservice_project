import React, { useState } from 'react'
import './loginaftersignup.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup"
import { signIn } from 'next-auth/react';

interface FormFields {
    phone_number: string;
    otp: string;
}

const phoneNumberOtpSchema = yup.object().shape({
    phone_number: yup.string().required("Phone Number is required"),
    otp: yup.string().required("OTP is required"),
});

interface LoginAfterSignupProps {
    closeModal: () => void
    phoneNumber: string;
}

export const LoginAfterSignup = ({ closeModal, phoneNumber }: LoginAfterSignupProps) => {

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<FormFields>({
        resolver: yupResolver(phoneNumberOtpSchema),
        defaultValues: {
            phone_number: phoneNumber,
            otp: "",
        },

    });

    const [verifyingOtp, setVerifyingOtp] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const loginOtpHandler = async (data: FormFields) => {
        setVerifyingOtp(true);
        setErrorMessage("");

        const normalizedPhone = data.phone_number.startsWith("0")
            ? data.phone_number.slice(1)
            : data.phone_number;

        try {
            const result = await signIn("credentials", {
                redirect: false,
                phone_number: normalizedPhone,
                otp: data.otp,
                signedUpUser: "true"
            });

            if (result?.error) {
                setErrorMessage(result.error);
                return;
            } else {
                closeModal()
            }

            console.log("OTP Verified Successfully");

        } catch (error) {
            console.error(error);
            setErrorMessage("Something went wrong");
        } finally {
            setVerifyingOtp(false);
        }
    };

    return (
        <div className='otp-container'>
            <div className='inner-otp-container'>
                <div className='otp-header'>
                </div>
                <div className='otp-body-container'>

                    <div className="otp-info">
                        <p>
                            Enter the OTP sent to <span>+91 {phoneNumber}</span>
                        </p>
                    </div>
                    <form onSubmit={handleSubmit(loginOtpHandler)}>
                        <div className="input-container">

                            {/* OTP */}
                            <div className="input-button-container">
                                <FontAwesomeIcon icon={faLock} className="icon-design" />
                                <Controller
                                    control={control}
                                    name="otp"
                                    render={({ field }) => (
                                        <input
                                            type="text"
                                            placeholder="Enter OTP"
                                            {...field}
                                            className={`input-button ${errors.otp ? "input-error" : ""
                                                }`}
                                        />
                                    )}
                                />
                            </div>

                            {errorMessage && (
                                <div className="error-container">
                                    <p>{errorMessage}</p>
                                </div>
                            )}

                            <div className='update-button-container'>
                                <div className="update-button">
                                    <button
                                        type="submit"
                                        disabled={verifyingOtp}
                                        style={{ backgroundColor: "black" }}
                                        className='login-after-signup-btn'
                                    >
                                        {verifyingOtp ? (
                                            <span className="loader"></span>
                                        ) : (
                                            "Verify OTP"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}