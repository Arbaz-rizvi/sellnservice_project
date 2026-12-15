import React from "react";
import "./faq.scss";
// import { FAqAccordion2 } from "../FaqAccordion2/FAqAccordion2";
import { FaqAccordion } from "./FaqAccordian";

interface FaQProps {
  categorySlug: string;
}
const FAQ = async ({ categorySlug }: FaQProps) => {
  return (
    <div className="faq-container">
      <h2 className="head">
         <span>FAQs</span>
      </h2>
      <div className="inner-faq-container">
        <FaqAccordion categorySlug={categorySlug} />
        {/* <FAqAccordion2  categorySlug={categorySlug}/> */}
      </div>
    </div>
  );
};

export default FAQ;
