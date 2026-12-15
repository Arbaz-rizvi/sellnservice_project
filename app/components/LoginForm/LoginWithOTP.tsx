import React, { useEffect, useState } from 'react'
import './loginwithotp.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faPhone } from '@fortawesome/free-solid-svg-icons';
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup"
import { sentOtpAction } from '@/app/api/accounts/login';
import { signIn } from 'next-auth/react';

interface LoginOtpProps {
  // setAuthValue: (value: "login" | "signup" | "loginWithOtp") => void;
  closeModal: () => void
  setIsUserValid: React.Dispatch<React.SetStateAction<boolean>>;
  isUserValid: boolean;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  setLoginType: React.Dispatch<React.SetStateAction<string>>;
  phoneNumber: string;
}

interface FormFields {
  phone_number: string;
  otp?: string;
}

const phoneNumberSchema = yup.object().shape({
  phone_number: yup
    .string()
    .required("Phone Number is required")
    .matches(/^\d{10}$/, "Please enter a valid 10-digit phone number"),
});

const phoneNumberOtpSchema = yup.object().shape({
  phone_number: yup.string().required("Phone Number is required"),
  otp: yup.string().required("OTP is required"),
});

export const LoginWithOTP = ({ closeModal, isUserValid, setIsUserValid, setPhoneNumber, phoneNumber, setLoginType }: LoginOtpProps) => {
  const [sendingOtp, setSendingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

 const {
  handleSubmit,
  control,
  formState: { errors },
} = useForm<FormFields>({
  resolver: yupResolver(
    otpSent ? phoneNumberOtpSchema : phoneNumberSchema
  ),
  defaultValues: {
    phone_number: phoneNumber,
  },
});

  const loginOtpHandler = async (data: FormFields) => {
    if (!otpSent) {
      setSendingOtp(true); // Start the OTP sending loader
      setPhoneNumber(data.phone_number)
      try {
        const result = await sentOtpAction(data.phone_number, setOtpSent, setIsUserValid, setErrorMessage);
        console.log("data", result);

      } catch (error) {
        console.error("Error sending OTP:", error);
        setErrorMessage("Failed to send OTP. Please try again.");
      } finally {
        setSendingOtp(false); // Stop the OTP sending loader
      }
    }
    else {
      setVerifyingOtp(true);
      try {
        const result = await signIn("credentials", {
          redirect: false,
          phone_number: data.phone_number,
          otp: data.otp,
          signedUpUser: "false"
        });
        if (result?.error) {
          // setErrorMessage(result.error);
        } else {
          closeModal();
        }
      } catch (error) {
        console.error("Error verifying OTP:", error);
        setErrorMessage("Failed to verify OTP. Please try again.");
      } finally {
        setVerifyingOtp(false);
      }
    }
  };

  const handleResendOtp = async () => {
    try {
      setSendingOtp(true);

      await sentOtpAction(
        phoneNumber,
        setOtpSent,
        setIsUserValid,
        setErrorMessage
      );

      setResendTimer(30);
      setCanResend(false);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      setErrorMessage("Failed to resend OTP");
    } finally {
      setSendingOtp(false);
    }
  };

  useEffect(() => {
    if (errorMessage) {
      console.log(errorMessage);
    }
  }, [errorMessage])

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (otpSent && !canResend) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [otpSent, canResend]);


  return (
    <div className='otp-container'>
      <div className='inner-otp-container'>
        <div className='otp-header'>
          {/* <div className='signin-container'>Sign in</div>
              <div className='signup-container'>Sign up</div> */}
        </div>
        <div className='otp-body-container'>
          <form onSubmit={handleSubmit(loginOtpHandler)}>
            <div className='input-container'>
              <div className='input-button-container'>
                <FontAwesomeIcon icon={faPhone} className='icon-design' />
                <Controller
                  control={control}
                  name="phone_number"
                  render={({ field }) => (
                    <input
                      type="tel"
                      id="phone_number"
                      placeholder="Enter your Phone Number"
                      {...field}
                      disabled={otpSent}
                      maxLength={10}
                      onChange={(e) => {
                        field.onChange(e.target.value.replace(/\D/g, "").slice(0, 10));
                      }}
                      className={`input-button ${errors.phone_number ? "input-error" : ""}`}
                    />
                  )}
                />
              </div>
               {errors.phone_number && (
                  <p className="field-error">{errors.phone_number.message}</p>
                )}
              {
                otpSent && !isUserValid &&
                (
                  <div className='input-button-container'>

                    <FontAwesomeIcon icon={faLock} className='icon-design' />
                    <Controller
                      control={control}
                      name="otp"
                      render={({ field }) => (
                        <input
                          type="text"
                          id="otp"
                          placeholder='Enter your OTP'
                          {...field}
                          maxLength={50}
                          className={`input-button ${errors.otp ? "input-error" : ""}`}
                        />
                      )}
                    />
                  </div>
                )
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
                  <button style={{ backgroundColor: "black" }}
                    disabled={sendingOtp || verifyingOtp} className='login-with-otp-btn'>
                    {sendingOtp ? (
                      <span className="loader"></span> // Loader for sending OTP
                    ) : verifyingOtp ? (
                      <span className="loader"></span> // Loader for verifying OTP
                    ) : otpSent ? (
                      "Verify OTP"
                    ) : (
                      "Continue"
                    )}
                  </button>
                </div>
              </div>
              <div className="otp-footer-container">
                {otpSent && (
                  <>
                    <button
                      className="login-modal-footer"
                      onClick={() => setLoginType("pin")}

                    >
                      Login with PIN
                    </button>

                    <div className="resend-otp-container">
                      {canResend ? (
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          className="resend-otp-btn"
                        >
                          Resend OTP
                        </button>
                      ) : (
                        <span className="resend-timer">
                          Resend OTP: <span> 00:{resendTimer}s</span>
                        </span>
                      )}
                    </div>
                  </>
                )}

              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}