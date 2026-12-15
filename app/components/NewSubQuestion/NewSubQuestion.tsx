"use client"

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import "./newsubquestion.scss"
import { NewQuestionOfSubQuestion } from '../NewQuestionOfSubQuestion/NewQuestionOfSubQuestion';
import { ChildQuestion, SubChildQuestion } from '@/app/states/deviceReportState';
import { NoDefects } from '../SubQuestions/NoDefects';
import { DeviceChildReport, DeviceReport } from '@/app/states/questionnaireState';

type NewSubQuestionProps = {
    onNext?: () => void;
    isNoDeffectButtonShow: boolean;
    setIsNoDeffectButtonShow: Dispatch<SetStateAction<boolean>>;
    subQuestions: ChildQuestion[] | undefined;
    setParent: Dispatch<SetStateAction<DeviceReport[] | []>>;
    parent: DeviceReport[] | [];
    setSelectedCategory: Dispatch<SetStateAction<SubChildQuestion[] | []>>;
    selectedCategory: SubChildQuestion[] | [];
    setSelectedQuestion: Dispatch<SetStateAction<ChildQuestion | null>>;
    selectedQuestion: ChildQuestion | null;
}

export const NewSubQuestion = ({
    onNext,
    isNoDeffectButtonShow,
    setIsNoDeffectButtonShow,
    subQuestions,
    setParent,
    parent: propsParent,
    setSelectedCategory,
    selectedCategory,
    setSelectedQuestion,
    selectedQuestion
}: NewSubQuestionProps) => {
    const [isNoDefectSelected, setIsNoDefectSelected] = useState(false);


    const handleParentClick = (subsection_category: SubChildQuestion[], question: ChildQuestion) => {
        setIsNoDeffectButtonShow(false)
        setSelectedCategory((selectedQuestion && selectedQuestion.id === question.id) ? [] : subsection_category);
        setSelectedQuestion((selectedQuestion && selectedQuestion.id === question.id) ? null : question);

        setParent((prev: DeviceReport[]) => {

            const existingParent = prev.find(
                (parent: DeviceReport) => parent.parentId === question.id
            );
            if (existingParent) {
                // If the parent with the same ID exists, update it
                return prev.map((parent: DeviceReport) => {
                    if (parent.parentId === question.id) {
                        return {
                            ...parent,
                            question: question.sub_question,
                            parentId: question.id,
                            weightage: question.weightage,
                            image: question.image || "",
                        };
                    }
                    return parent;
                });
            } else {
                // If it doesn't exist, add a new parent

                const newParent = {
                    question: question.sub_question,
                    parentId: question.id,
                    weightage: question.weightage,
                    image: question.image || "",
                    child: [],
                };
                return [...prev, newParent];
            }
        });
    };


    const setParentDefect = () => {
        setParent((prev) => prev.slice(0, 1));
        setIsNoDefectSelected(true);
        setSelectedQuestion(null);
    };

    const handleChildClick = (child: DeviceChildReport) => {

        child.selected = !child.selected;
        setParent((prev: DeviceReport[]) => {
            return prev.map((parent: DeviceReport) => {
                if (parent.parentId === child.subsection_category) {
                    const childIndex = parent.child.findIndex(
                        (c: DeviceChildReport) => c.id === child.id
                    );

                    if (childIndex !== -1) {
                        // Remove the child if it exists in the parent's child array
                        parent.child.splice(childIndex, 1);
                    } else {
                        // Append the child to the selected parent's child array
                        // parent.child.push(child);
                        parent.child = [...parent.child, child];
                    }

                    return { ...parent };
                }
                return parent;
            });
        });
    };

    useEffect(() => {

        if (!isNoDefectSelected && (subQuestions?.length ?? 0) > 0 && !selectedQuestion) {
            const first = subQuestions![0];

            handleParentClick(
                first.subsection_category,
                first
            );
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [subQuestions, selectedQuestion]);

    console.log("Selected Category in Sub Question", selectedQuestion);

    return (
        <>
            {subQuestions && subQuestions.length > 0 &&
                <div className='newsubquestion-container'>
                    <div className="questions-container">
                        {/* <div className="defects-header">
                            <FontAwesomeIcon icon={faMagnifyingGlass} className="icon" />
                            <h3>Display Defect</h3>
                        </div> */}
                        <div className="defects-body">
                            <div
                                className={
                                    isNoDefectSelected
                                        ? "selected-question"
                                        : "defects-buttons"
                                }
                                onClick={() => {
                                    setParentDefect();
                                    setIsNoDefectSelected(true);
                                }}
                            >
                                <span>No Defects</span>
                            </div>
                            {subQuestions.map((child: ChildQuestion) => (
                                <div
                                    key={child.id}
                                    onClick={() => {
                                        setIsNoDefectSelected(false);
                                        handleParentClick(child.subsection_category, child);
                                    }}
                                    className={`${selectedQuestion?.id === child.id ? "selected-question" : "defects-buttons"}`}
                                >
                                    <span>{child.sub_question}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    {isNoDeffectButtonShow && (
                        <>
                            <NoDefects />
                        </>
                    )
                    }
                    {selectedCategory?.length > 0 && (
                        <NewQuestionOfSubQuestion
                            selectedCategory={selectedCategory}
                            onNext={onNext}
                            handleChildClick={handleChildClick}
                            parent={propsParent}
                            isNoDefectSelected={isNoDefectSelected}
                        />
                    )}
                    {isNoDeffectButtonShow && (
                        <div className='no-defects-button-container'>
                            <button>No Defects</button>
                        </div>
                    )}
                </div>
            }
        </>
    )
}