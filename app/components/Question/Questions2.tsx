import React from 'react'
import './question.scss'
// import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import { ParentQuestion } from '@/app/states/deviceReportState';

type QuestionProps = {
    setFirstAnswer: React.Dispatch<React.SetStateAction<string | null>>;
    setSecondAnswer: React.Dispatch<React.SetStateAction<string | null>>;
    handleButtonClick: (device_question: ParentQuestion, if_yes: boolean) => void;
    deviceQuestions: ParentQuestion | null;
    setIsSameIMEI: React.Dispatch<React.SetStateAction<boolean>>;
    firstAnswer: string | null,
    secondAnswer: string | null,
}

export const Question = ({ deviceQuestions, handleButtonClick, setIsSameIMEI, setFirstAnswer, setSecondAnswer, firstAnswer, secondAnswer }: QuestionProps) => {
    return (
        <div className="question-container">
            <div className="question-header-container">
                <h2>Initial Check</h2>
                <p>Answer the questions honestly for accurate values</p>
            </div>
            <div className="question-body-container">
                <div className="make-call-header">
                    <h3>
                        {/* <FontAwesomeIcon icon={faMobile} className="mobile-icon" /> */}
                        {deviceQuestions?.question}
                    </h3>
                </div>
                <div className="image-and-button-container">
                    {/* <div className="image-container">
                        <div className="image-inner">
                            <Image
                                src={deviceQuestions?.prop_image || "/images/phone.webp"}
                                alt="phone image"
                                fill
                                sizes="80px"
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                    </div> */}
                    <div className="button-container">
                        <button
                            className={firstAnswer === "Yes" ? "active-btn" : ""}
                            onClick={() => {
                                if (deviceQuestions) {
                                    handleButtonClick(deviceQuestions, true);
                                }
                                setFirstAnswer("Yes")
                            }}
                        >
                            <FontAwesomeIcon icon={faCircleCheck} className="icon" style={{ color: "green" }} />
                            Yes
                        </button>
                        <button
                            className={firstAnswer === "No" ? "active-btn black-btn" : "black-btn"}
                            onClick={() => {
                                if (deviceQuestions) {
                                    handleButtonClick(deviceQuestions, false);
                                }
                                setFirstAnswer("No")
                            }}>
                            <FontAwesomeIcon icon={faCircleXmark} className="icon" style={{ color: "Red" }} />
                            No
                        </button>
                    </div>
                </div>

                <div className='make-iemi-header'>
                    <h3>
                        Does your device have a valid GST bill with the same IMEI?
                    </h3>
                </div>

                <div className='button-container'>
                    <button
                        className={secondAnswer === "Yes" ? "active-btn" : ""}
                        onClick={() => {
                            setIsSameIMEI(true)
                            setSecondAnswer("Yes")
                        }}
                    >
                        <FontAwesomeIcon icon={faCircleCheck} className="icon" style={{ color: "green" }} />
                        Yes
                    </button>
                    <button
                        className={secondAnswer === "No" ? "active-btn black-btn" : "black-btn"}
                        onClick={() => {
                            setIsSameIMEI(false)
                            setSecondAnswer("No")
                        }}
                    >
                        <FontAwesomeIcon icon={faCircleCheck} className="icon" style={{ color: "red" }} />
                        No
                    </button>
                </div>
            </div>
        </div>
    )
}


