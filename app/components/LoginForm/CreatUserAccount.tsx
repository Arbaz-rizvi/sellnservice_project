import React, { useState } from 'react'
import "./creatuseraccount.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup"
// import { signIn } from 'next-auth/react';
import { verifyOtpAction } from '@/app/api/accounts/login';

const createUserSchema = yup.object().shape({
    phone_number: yup
        .string()
        .required("Phone number is required")
        .matches(/^[0-9]*$/, "Only numbers are allowed")
        .test(
            "len",
            "Number should be exactly 10 digits",
            (value) => {
                if (!value) return false;

                const normalized = value.startsWith("0") ? value.slice(1) : value;

                // don't show error while typing less digits
                if (normalized.length < 10) return true;

                return normalized.length === 10;
            }
        ),

    name: yup
        .string()
        .required("Name is required"),

    password: yup
        .string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters"),

    email: yup
        .string()
        .required("Email is required")
        .matches(
            /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+\.[A-Za-z]{2,}$/,
            "Please enter a valid email address"
        )
});

interface CreateUserFormFields {
    phone_number: string;
    name: string;
    password: string;
    email: string;
}

interface UserModalProps {
    closeModal: () => void
    setIsSignupSuccess: React.Dispatch<React.SetStateAction<boolean>>;
    setIsUserValid: React.Dispatch<React.SetStateAction<boolean>>;
    setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
    phoneNumber: string;
}


export const CreatUserAccount = ({ setIsSignupSuccess, setIsUserValid, setPhoneNumber, phoneNumber }: UserModalProps) => {
    const [verifyUserLoading, setVerifyUserLoading] = useState(false);
    const [marketingConsent, setMarketingConsent] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<CreateUserFormFields>({
        resolver: yupResolver(createUserSchema),
        mode: "onChange", // important
        defaultValues: {
            phone_number: phoneNumber,
        },
    });

    const verifyOtpCreateUser = async (data: CreateUserFormFields) => {

        setVerifyUserLoading(true);
        setPhoneNumber(data.phone_number)

        try {
            const result = await verifyOtpAction(data, setIsSignupSuccess, setIsUserValid, setErrorMessage);

            // setIsSignupSuccess(true);
            // setIsUserValid(false);

            if (result?.error) {
                setErrorMessage(result.error);
            } else {
                // closeModal();
            }
        } catch (error) {
            console.error("Error create User: ", error);
        } finally {
            setVerifyUserLoading(false);
        }

    };


    return (
        <div className='creat-user-container'>
            <div className='inner-creat-user-container'>
                {/* <div className='creat-user-header'>
                </div> */}
                <div className='creat-user-body-container'>
                    <form onSubmit={handleSubmit(verifyOtpCreateUser)}>
                        <div className='input-container'>
                            <div className='input-button-container'>
                                <FontAwesomeIcon icon={faPhone} className='icon-design' />
                                <Controller
                                    control={control}
                                    name="phone_number"
                                    render={({ field }) => (
                                        <input
                                            type="text"
                                            id="phone_number"
                                            placeholder={errors.phone_number ? errors.phone_number.message : 'Enter your Phone Number'}
                                            {...field}
                                            // readOnly
                                            maxLength={10}
                                            className={`input-button ${errors.phone_number ? "input-error" : ""}`}
                                        />

                                    )}
                                />
                            </div>
                            {errors.phone_number && (
                                <p>{errors.phone_number.message}</p>
                            )}
                            <div className='input-button-container'>
                                <div className='icon-container'></div>
                                <FontAwesomeIcon icon={faUser} className='icon-design' />
                                <Controller
                                    control={control}
                                    name="name"
                                    render={({ field }) => (
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder='Enter your name'
                                            {...field}
                                            maxLength={50}
                                            className={`input-button ${errors.name ? "input-error" : ""}`}
                                        />
                                    )}
                                />
                            </div>
                            <div className='input-button-container'>
                                <div className='icon-container'></div>
                                <FontAwesomeIcon icon={faEnvelope} className='icon-design' />

                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => (
                                        <input
                                            {...field}
                                            type="text"
                                            placeholder="Enter your email"
                                            className={`input-button ${errors.email ? "input-error" : ""}`}
                                        />
                                    )}
                                />
                            </div>
                            {errors.email && (
                                <p className='error-container'>{errors.email.message}</p>
                            )}
                            <div className='input-button-container'>
                                <div className='icon-container'></div>
                                <FontAwesomeIcon icon={faLock} className='icon-design' />
                                <Controller
                                    name="password"
                                    control={control}
                                    render={({ field }) => (
                                        <input
                                            {...field}
                                            type="password"
                                            id="password"
                                            placeholder="Enter your password"
                                            maxLength={50}
                                            className={`input-button ${errors.password ? "input-error" : ""}`}
                                        />
                                    )}
                                />
                            </div>
                            {errors.password &&
                                <p>{errors.password.message}</p>
                            }
                            {
                                errorMessage && (
                                    <div className='error-container'>
                                        <p>{errorMessage}</p>
                                    </div>
                                )
                            }
                            <div className='update-button-container'>
                                <div className='update-button'>
                                    <button style={{ backgroundColor: "black" }}>{verifyUserLoading ? <span className="loader"></span> : "Signup"}</button>
                                </div>
                            </div>

                            <div className="marketing-consent">
                                <label className="marketing-consent__label">
                                    <input
                                        type="checkbox"
                                        checked={marketingConsent}
                                        onChange={(e) => setMarketingConsent(e.target.checked)}
                                    />
                                    <span>
                                        I&apos;d like to receive promotional offers, updates, and service
                                        notifications via WhatsApp and email.
                                    </span>
                                </label>
                            </div>


                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}