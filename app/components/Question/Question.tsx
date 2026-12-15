import React from 'react'
import './question.scss'
// import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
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
                <h2 className="Questionnaire-header-text">Initial Check</h2>
                <p className="Questionnaire-header-discreption">Answer the questions honestly for accurate values</p>
            </div>
            <div className="question-body-container">
                <div className="make-call-header">
                    <h3>
                        {/* <FontAwesomeIcon icon={faMobile} className="mobile-icon" /> */}
                        {deviceQuestions?.question}
                    </h3>
                </div>
                <div className="image-and-button-container">
                    <div className="button-container">

                        {/* make call Yes button */}

                        <button
                            className={`call-card ${firstAnswer === "Yes" ? "active" : ""}`}
                            onClick={() => {
                                if (deviceQuestions) {
                                    handleButtonClick(deviceQuestions, true);
                                }
                                setFirstAnswer("Yes");
                            }}
                        >
                            <div className="call-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>

                            <div className="call-content">
                                <h3>Yes</h3>
                                <p>Calls work normally</p>
                            </div>
                        </button>

                        <button
                            className={`call-card danger ${firstAnswer === "No" ? "active" : ""}`}
                            onClick={() => {
                                if (deviceQuestions) {
                                    handleButtonClick(deviceQuestions, false);
                                }
                                setFirstAnswer("No");
                            }}
                        >
                            <div className="call-icon">
                                <FontAwesomeIcon icon={faXmark} />
                            </div>

                            <div className="call-content">
                                <h3>No</h3>
                                <p>Cannot make or receive calls</p>
                            </div>
                        </button>
                    </div>
                </div>

                <div className='make-iemi-header'>
                    <h3>
                        Does your device have a valid GST bill with the same IMEI?
                    </h3>
                </div>

                <div className="button-container">
                    <button
                        className={`gst-card ${secondAnswer === "Yes" ? "active" : ""}`}
                        onClick={() => {
                            setIsSameIMEI(true);
                            setSecondAnswer("Yes");
                        }}
                    >
                        <div className="icon-circle">
                            <FontAwesomeIcon icon={faCheck} />
                        </div>

                        <div className="content">
                            <h3>Yes</h3>
                            <p>I have a valid GST bill</p>
                        </div>
                    </button>

                    <button
                        className={`gst-card no-card ${secondAnswer === "No" ? "active" : ""}`}
                        onClick={() => {
                            setIsSameIMEI(false);
                            setSecondAnswer("No");
                        }}
                    >
                        <div className="icon-circle">
                            <FontAwesomeIcon icon={faXmark} />
                        </div>

                        <div className="content">
                            <h3>No</h3>
                            <p>I don&apos;t have a GST bill</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}