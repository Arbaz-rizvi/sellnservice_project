import React from 'react'
import Image from "next/image";
import "./newquestionofsubquestion.scss"
import { SubChildQuestion } from '@/app/states/deviceReportState';
import { DeviceChildReport, DeviceReport } from '@/app/states/questionnaireState';

type NewQuestionOfSubQuestionProps = {
    onNext?: () => void;
    selectedCategory: SubChildQuestion[] | [];
    parent: DeviceReport[] | [];
    handleChildClick: (child: DeviceChildReport) => void;
    isNoDefectSelected?: boolean;
}

export const NewQuestionOfSubQuestion = ({ onNext, selectedCategory, parent, handleChildClick, isNoDefectSelected }: NewQuestionOfSubQuestionProps) => {
    return (
        <>
            <div className='questionofsubquestion-container'>
                {isNoDefectSelected ? (
                    <div className="no-defect-selected">
                        <div className="floating-rings">
                            <span className="orbit orbit-1"></span>
                            <span className="orbit orbit-2"></span>

                            <div className="success-icon">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="38"
                                    height="38"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 6L9 17L4 12" />
                                </svg>
                            </div>
                        </div>

                        <div className="status-badge">
                            No Defects Selected
                        </div>

                        <h3 className='main-head'>Device Marked as Defect-Free</h3>

                        <p>
                            You have confirmed that this device is free from defects.
                            The inspection process will continue without individual defect selection.
                        </p>

                        <div className="shine"></div>
                    </div>
                ) : (selectedCategory.map((subChild: SubChildQuestion) => (
                    <div
                        key={subChild.id}
                        className={`defects-container ${parent?.flatMap((parent: { child: DeviceChildReport[] }) => parent.child)
                            .some((child: DeviceChildReport) => child.id === subChild.id) ? "select-subchild" : ""}`}
                        onClick={() => handleChildClick(subChild)}>
                        <div className="defect-image-container">
                            <Image
                                src={subChild.image}
                                alt="phone image"
                                fill
                                sizes="80px"
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                        <p>{subChild.question_of_subquestion}</p>
                        {/* <input type='checkbox' name='r' /> */}
                    </div>
                )))}
            </div>
            <div
                onClick={onNext}
                className="continue-button"
            >
                <button>
                    {isNoDefectSelected ? "Continue" : "Next"}
                </button>
            </div>
        </>
    )
}