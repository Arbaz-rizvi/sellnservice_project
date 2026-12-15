import React, { Dispatch, SetStateAction } from 'react'
import './subquestions.scss'
import { NoDefects } from './NoDefects';
import { QuestionsOfSubquestions } from '../QuestionsOfSubQuestions/QuestionsOfSubquestions';
import { ChildQuestion, SubChildQuestion } from '@/app/states/deviceReportState';
import { DeviceReport, DeviceChildReport } from '@/app/states/questionnaireState';


interface SubQuestionProps {
    isNoDeffectButtonShow: boolean;
    setIsNoDeffectButtonShow: Dispatch<SetStateAction<boolean>>;
    subQuestions: ChildQuestion[];
    setParent: Dispatch<SetStateAction<DeviceReport[] | []>>;
    parent: DeviceReport[] | [];
    setSelectedCategory: Dispatch<SetStateAction<SubChildQuestion[] | []>>;
    selectedCategory: SubChildQuestion[] | [];
    setIsNoDeffectClicked: Dispatch<SetStateAction<boolean>>;
    isNoDeffectClicked: boolean;
    setSelectedQuestion: Dispatch<SetStateAction<ChildQuestion | null>>;
    selectedQuestion: ChildQuestion | null;
    showSubQuestion: boolean
    setWarrantyPage: Dispatch<SetStateAction<boolean>>;

}

export const SubQuestions = ({
    isNoDeffectButtonShow,
    setIsNoDeffectButtonShow,
    subQuestions,
    setParent,
    parent: propsParent,
    setSelectedCategory,
    selectedCategory,

    // setIsNoDeffectClicked,
    // isNoDeffectClicked,
    setSelectedQuestion,
    showSubQuestion,
    selectedQuestion,
    setWarrantyPage,

}: SubQuestionProps) => {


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

    const isWarrantyPage = async () => {
        setWarrantyPage(true)
    }

    return (
        <>
            {showSubQuestion && subQuestions ? (
                <>
                    <div className='inner-subquestion-container'>
                        <div className='navigation-container'>
                            {
                                subQuestions.map((child: ChildQuestion) => (
                                    <div key={child.id}
                                        className="inner-nav-conatiner"
                                    // className={`inner-nav-conatiner ${selectedQuestion?.id === child.id ? "selected-question" : ""}`}
                                    >
                                        <button
                                            className={`${selectedQuestion?.id === child.id ? "selected-question" : ""}`}
                                            onClick={() =>
                                                handleParentClick(child.subsection_category, child)
                                            }
                                        >
                                            <span>{child.sub_question}</span><p>➤</p>
                                        </button>
                                        {/* show question container for mobile view */}
                                        {selectedQuestion?.id === child.id && (
                                            <div className="question-container mobile">
                                                {isNoDeffectButtonShow && <NoDefects />}
                                                {selectedCategory?.length > 0 && (
                                                    <QuestionsOfSubquestions
                                                        selectedCategory={selectedCategory}
                                                        handleChildClick={handleChildClick}
                                                        parent={propsParent}
                                                    />
                                                )}
                                                {isNoDeffectButtonShow && (
                                                    <div className="no-defects-button-container">
                                                        <button>No Defects</button>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                    </div>
                                ))
                            }
                            <div className='submit-btn-mobile-container'>
                                <button onClick={isWarrantyPage} >Submit</button>
                            </div>
                        </div>
                        
                        <div className='question-container web'>
                            <div className='question-heading'>
                                <h2>Does your Device has any of these defects?</h2>
                                </div>
                            {isNoDeffectButtonShow && (
                                <>
                                    <NoDefects />

                                </>
                            )
                            }
                            {selectedCategory && selectedCategory.length > 0 && (
                                <QuestionsOfSubquestions selectedCategory={selectedCategory} handleChildClick={handleChildClick} parent={propsParent} />
                            )}
                            {isNoDeffectButtonShow && (
                                <div className='no-defects-button-container' onClick={isWarrantyPage}>
                                    <button>No Defects</button>
                                </div>
                            )}

                            <div className='submit-button' onClick={isWarrantyPage}>
                                <button>Continue</button>
                            </div>

                        </div>

                    </div>
                </>
            ) : null}
        </>

    )
}

