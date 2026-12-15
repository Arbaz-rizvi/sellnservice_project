import React from "react";
import "./firstquestion.scss";
import Image from "next/image";
import { ParentQuestion } from "@/app/states/deviceReportState";

interface FirstQuestionProps {
  handleButtonClick: (device_question: ParentQuestion, if_yes: boolean) => void;
  deviceQuestions: ParentQuestion;
}

export const FirstQuestion = ({
  handleButtonClick,
  deviceQuestions,
}: FirstQuestionProps) => {
  return (
    <div className="inner-body-container">
      <div className="inner-body-header">
        <span>{deviceQuestions.question}</span>
      </div>
      <div className="body-image-container">
        <div className="button-continer">
          <button onClick={() => handleButtonClick(deviceQuestions, true)}>
            <span>Yes</span>
          </button>
          <button
            onClick={() => handleButtonClick(deviceQuestions, false)}
            style={{ backgroundColor: "black" }}
          >
            <span>No</span>
          </button>
        </div>
        <div className="image-continer">
          <Image
            src={deviceQuestions.prop_image}
            alt="Phone images"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
          />
        </div>
      </div>
    </div>
  );
};
