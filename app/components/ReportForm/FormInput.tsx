"use client"
import { ReportInput } from "@/app/states/reportState";
import React from "react";
import "./reportform.scss";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

interface Template {
  title: string;
  fields: ReportInput[];
}

interface InputProps {
  template: Template,
  onSubmit: SubmitHandler<FieldValues>;
  loading: boolean,
  message: string | null,
  error: string | null
}

export const FormInput = ({ template, onSubmit, loading, message, error }: InputProps) => {

  const { title, fields } = template
  const { register, handleSubmit, formState: { errors } } = useForm()

  const renderFields = (fields: ReportInput[]) => {
    return fields.map((field: ReportInput, index: number) => {
      const { type, title, name } = field;
      const hasError = !!errors[name];

      return (
        <div className={`form-field ${hasError ? "error-border" : ""}`} key={index}>
          {(() => {
            const commonProps = {
              className: `input-field`,
              placeholder: title,

              ...register(name, { required: true }),
            };

            switch (type) {
              case "textarea":
                return <textarea rows={5} {...commonProps} />;
              case "email":
              case "text":
              default:
                return <input type={type} {...commonProps} />;
            }
          })()}
        </div>
      );
    });
  };
  return (
    <div className="form-card2">
      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <p className="form-heading">{title}</p>
        {renderFields(fields)}
        <button className="sendMessage-btn">
          {loading ?
            (
              <span className="loader"></span>
            ) : (
              <span>Send Message</span>
            )}
        </button>
        <div className="content">
          {message && <span className="success-message">{message}</span>}
          {error && <span className="error-message">{error}</span>}
        </div>
      </form>



    </div>
  );
};
