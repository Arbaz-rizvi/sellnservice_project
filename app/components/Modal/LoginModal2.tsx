import React, { useState } from "react";
import "./loginmodal2.scss"
import { LoginWithOTP } from "../LoginForm/LoginWithOTP";
// import { CreatUserAccount } from "../LoginForm/CreatUserAccount";
// import { LoginWithPin } from "../LoginForm/LoginWithPin";
import { createPortal } from "react-dom";
import { CreatUserAccount } from "../LoginForm/CreatUserAccount";
import { LoginAfterSignup } from "../LoginForm/LoginAfterSignup";
import { LoginWithPin } from "../LoginForm/LoginWithPin";

interface LoginModalProps {
    isOpen: boolean;
    closeModal: () => void;
}

export const LoginModal2 = ({ isOpen, closeModal }: LoginModalProps) => {

    const [isUserValid, setIsUserValid] = useState(false);
    const [isSignupSuccess, setIsSignupSuccess] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [loginType, setLoginType] = useState("otp");


    if (!isOpen) return null;

    return createPortal(
        <div className="login-modal-overlay" onClick={closeModal}>
            <div className="login-modal-container" onClick={(e) => e.stopPropagation()}>
                {/* LEFT SIDE (Design only) */}
                <div className="login-modal-left">
                    <div className="login-modal-left-content">
                        <h1 className="login-modal-tagline">
                            The Trusted <br />
                            Marketplace for <br />
                            Your Gadgets.
                        </h1>

                        <p className="login-modal-description">
                            Sell, repair, and manage your premium devices in one ecosystem.
                        </p>

                        <div className="login-modal-avatars">
                            <span className="avatar-text">
                                Joined by 15,000+ users
                            </span>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE (YOUR LOGIC HERE) */}
                <div className="login-modal-right">

                    {/* CLOSE BUTTON */}
                    <button className="login-modal-close" onClick={closeModal}>
                        ×
                    </button>

                    <div className="login-modal-form-container">

                        <div className="login-modal-header">
                            <div className="login-title-container">
                                <div className="otp-header-container">
                                    <h3 className="login-heading">
                                        Login <span>or</span> Signup
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* BODY (UNCHANGED LOGIC) */}
                        <div className="login-container">

                            {isUserValid && !isSignupSuccess &&  (
                                <CreatUserAccount
                                    closeModal={closeModal}
                                    setIsSignupSuccess={setIsSignupSuccess}
                                    setIsUserValid={setIsUserValid}
                                    setPhoneNumber={setPhoneNumber}
                                    phoneNumber={phoneNumber}
                                />)}
                           {loginType === "otp" &&
                                !isUserValid &&
                                !isSignupSuccess && (
                                    <LoginWithOTP
                                        closeModal={closeModal}
                                        setIsUserValid={setIsUserValid}
                                        isUserValid={isUserValid}
                                        setPhoneNumber={setPhoneNumber}
                                        phoneNumber={phoneNumber}
                                        setLoginType={setLoginType}
                                    />
                                )}

                            {isSignupSuccess && (
                                <LoginAfterSignup
                                    closeModal={closeModal}
                                    phoneNumber={phoneNumber}
                                />)}

                            {loginType === "pin" && (
                                <LoginWithPin closeModal={closeModal} setLoginType={setLoginType} phoneNumber={phoneNumber}/>
                            )}

                        </div>

                        {/* FOOTER */}

                    </div>
                </div>
            </div>
        </div>,
        document.body
    )
}