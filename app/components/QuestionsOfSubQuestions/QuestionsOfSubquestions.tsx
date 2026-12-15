import React from 'react'
import './questionsofsubquestions.scss'
import Image from 'next/image';
import { SubChildQuestion } from '@/app/states/deviceReportState';
import { DeviceChildReport, DeviceReport } from '@/app/states/questionnaireState';

interface QuestionSubQuestionProps {
    selectedCategory: SubChildQuestion[] | [];
    parent: DeviceReport[] | [];
    handleChildClick: (child: DeviceChildReport) => void
}

export const QuestionsOfSubquestions = ({ selectedCategory, parent, handleChildClick }: QuestionSubQuestionProps) => {

    return (
        <div className='defects-questions-container'>
            {/* <div className="defects-header">
                <span>Does your Device has any of these defects?</span>
            </div> */}

            {
                selectedCategory.map((subChild: SubChildQuestion) => (
                    <div key={subChild.id}
                        //  className="defects-container" 
                        className={`defects-container ${parent?.flatMap((parent: { child: DeviceChildReport[] }) => parent.child)
                            .some((child: DeviceChildReport) => child.id === subChild.id) ? "select-subchild" : "" }`}
                        onClick={() => handleChildClick(subChild)}>
                        <div className="defects-image-container">
                            <Image
                                src={subChild.image}
                                alt="Phone images"
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                            />
                        </div>
                        <div className='defects-name-container'>
                            <span>{subChild.question_of_subquestion}</span>
                        </div>

                    </div>
                ))
            }

        </div>
    )
}
