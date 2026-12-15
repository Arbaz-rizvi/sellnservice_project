import React from "react";
import "./feedback.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComment } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export const FeedBack = () => {
  return (
    <Link href={`/report-form`} className="feedback">
      <FontAwesomeIcon icon={faComment} color="white" className="icon-design" />
      <span className="feedback-text">Feedback</span>
    </Link>

  );
};
