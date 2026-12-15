"use client";

import React, { useState } from "react";
import "./loginmodal.scss";

import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
// import { LoginWithPin } from "../LoginForm/LoginWithPin";
// import { CreatUserAccount } from "../LoginForm/CreatUserAccount";
// import { LoginWithOTP } from "../LoginForm/LoginWithOTP";

interface LoginModalProps {
  isOpen: boolean;
  closeModal: () => void;
}

export const LoginModal = ({ isOpen, closeModal }: LoginModalProps) => {
  const [authChoice, setAuthChoice] = useState<
    "login" | "signup" | "loginWithOtp"
  >("loginWithOtp");

  // const setAuthValue = (value: "login" | "signup" | "loginWithOtp") => {
  //   setAuthChoice(value);
  // };

  return (
    <>
      {isOpen && (
        <Dialog
          placeholder="true"
          className="custom-dialog"
          onPointerEnterCapture={() => {}}
          onPointerLeaveCapture={() => {}}
          open={isOpen}
          handler={closeModal}
          animate={{
            mount: { scale: 1, y: 0 },
            unmount: { scale: 0.9, y: -100 },
          }}
        >
          {/* <DialogHeader
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    ></DialogHeader> */}
          <DialogBody
            placeholder="true"
            onPointerEnterCapture={() => {}}
            onPointerLeaveCapture={() => {}}
          >
            <div className="dialog-body-container">
              {/* <div className="cancel-header-button"></div> */}
              <div className="login-title-container">
                <div
                  className={`otp-container ${authChoice === "loginWithOtp" ? "selected-contianer" : ""}`}
                  onClick={() => setAuthChoice("loginWithOtp")}>
                  <h3><span>  Login With OTP  </span></h3>
                </div>
                {/* <div className="sign-in-container" ><h3><span>Login</span></h3></div>  */}
                {/* <div
                  className={`otp-container ${
                    authChoice === "login" ? "selected-contianer" : ""
                  }`}
                  onClick={() => setAuthChoice("login")}
                >
                  <h3>
                    <span> Login With Pin </span>
                  </h3>
                </div> */}
                <div
                  className={`sign-up-container ${
                    authChoice === "signup" ? "selected-contianer" : ""
                  }`}
                  onClick={() => setAuthChoice("signup")}
                >
                  <h3>
                    <span>Sign Up</span>
                  </h3>
                </div>
                <div className="cancel-button">
                  <button onClick={closeModal}>╳</button>
                </div>
              </div>
              {/* <div className={`login-container`}>
                {authChoice === "loginWithOtp" && (
                  <LoginWithOTP
                    setAuthValue={setAuthValue}
                    closeModal={closeModal}
                  />
                )}
                {authChoice === "signup" && (
                  <CreatUserAccount closeModal={closeModal} />
                )}
                {authChoice === "login" && (
                  <LoginWithPin closeModal={closeModal} />
                )}
              </div> */}
            </div>
          </DialogBody>
          <DialogFooter
            placeholder="true"
            onPointerEnterCapture={() => {}}
            onPointerLeaveCapture={() => {}}
            className="footer-containe"
          >
            <Button
              placeholder="true"
              onPointerEnterCapture={() => {}}
              onPointerLeaveCapture={() => {}}
              onClick={closeModal}
              className="close-btn"
            >
              <span>Close</span>
            </Button>
          </DialogFooter>
        </Dialog>
      )}
    </>
  );
};