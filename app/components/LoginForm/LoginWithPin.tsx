import React, { useEffect, useState } from 'react'
import { signIn } from "next-auth/react";
import './loginwithpin.scss'
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faPhone } from '@fortawesome/free-solid-svg-icons';

const schema = yup.object().shape({
  phone_number: yup.string().required("Phone Number is required"),
  password: yup.string().required('Password is required'),

});

interface LoginInputPropes {
  phone_number: string;
  password: string
}

interface HandleModalProps {
  closeModal: () => void;
  setLoginType: React.Dispatch<React.SetStateAction<string>>;
  phoneNumber: string;
}

export const LoginWithPin = ({ closeModal, setLoginType, phoneNumber }: HandleModalProps & { phoneNumber: string }) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loginPinLoading, setLoginOtpLoading] = useState(false);
 const {
  handleSubmit,
  control,
  formState: { errors },
} = useForm({
  resolver: yupResolver(schema),
  defaultValues: {
    phone_number: phoneNumber,
  },
});

  const onSubmit = async (data: LoginInputPropes) => {
    setErrorMessage(null);
    setLoginOtpLoading(true);
    try {
      const result = await signIn("credentials", {
        redirect: false,
        phone_number: data.phone_number,
        password: data.password,
      });
      if (result?.error) {
        setErrorMessage(result.error);
      } else {
        closeModal();
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setErrorMessage("Failed to verify OTP. Please try again.");
    } finally {
      setLoginOtpLoading(false);
    }

  };

  useEffect(() => {
    if (errorMessage) {
      console.log(errorMessage);
    }
  }, [errorMessage])


  return (
    <div className='login-pin-container'>
      <div className='inner-login-pin-container'>
        <div className='login-header'>
          {/* <div className='signin-container'>Sign in</div>
          <div className='signup-container'>Sign up</div> */}
        </div>
        <div className='login-body-container'>
          <form onSubmit={handleSubmit(onSubmit)}>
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
                      // disabled={otpSent}
                      maxLength={10}
                      onChange={(e) => {
                        field.onChange(e.target.value.replace(/\D/g, "").slice(0, 10));
                      }}
                      className={`input-button ${errors.phone_number ? "input-error" : ""}`}
                    />
                  )}
                />
              </div>
              <div className='input-button-container'>
                <div className='icon-container'></div>
                <FontAwesomeIcon icon={faLock} className='icon-design' />
                <Controller
                  control={control}
                  name="password"
                  render={({ field }) => (
                    <input
                      type="password"
                      id="password"
                      placeholder='Enter your Password'
                      {...field}
                      maxLength={50}
                      className={`input-button ${errors.password ? "input-error" : ""}`}
                    />
                  )}
                />
              </div>
              {
                errorMessage && (
                  <div className='error-container'>
                    <p>{errorMessage}</p>
                  </div>
                )
              }
              <div className='update-button-container'>
                {/* <div className='forgot-container'>Forgot your password?</div> */}
                <div className='update-button'>
                  <button
                    type='submit'
                    style={{ backgroundColor: "black" }}
                    disabled={loginPinLoading}>
                    {loginPinLoading ? <span className="loader"></span> : "Login"}

                  </button>
                </div>
              </div>
              <div
                className="login-modal-footer"
                onClick={() => setLoginType("otp")}
              >
                Login with OTP
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}