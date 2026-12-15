"use client"
import React, { useState } from "react";
import "./reportform.scss";
import Image from "next/image";
import { FormInput } from "./FormInput";
import { FieldValues } from "react-hook-form";
import { create_user_report } from "@/app/api/user_report/report";

export const ReportForm = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const template = {
    title: "Help Us Improve - Report a Problem.",
    fields: [
      {
        title: "Name",
        type: "text",
        name: "name"
      },
      {
        title: "Email",
        type: "email",
        name: "email"
      },
      {
        title: "Your Feedback Makes Us Better",
        type: "textarea",
        name: "user_feedback"
      }
    ]
  }

  const formSubmitHandler = async (data: FieldValues) => {
    const allFieldsFilled = Object.values(data).every(value => String(value).trim() !== "");
    if (allFieldsFilled) {
      setIsLoading(true);
      setMessage(null);
      setError(null);
      try {
        await create_user_report(data["name"], data["email"], data["user_feedback"]);
        setMessage("Thank you for your feedback!");
      } catch (error) {
        console.error("Error submitting user report:", error);
        setError("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    } else {
      setError("Please fill in all fields.");
    }
  };



  return (
    <div className="report-form-comtainer">
      <div className="inner-report-form-container">
        <div className="form-container">
          <div className="image-container">
            <Image
              src="/images/feedback.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
              className="service-image"
            />
          </div>
          <div className="form-fill-container">
            <div className="form-card1">
              <FormInput template={template} onSubmit={formSubmitHandler} loading={isLoading} message={message} error={error} />
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
